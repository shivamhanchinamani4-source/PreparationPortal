# frozen_string_literal: true

# Explicit, fail-loud build-time patch script for Judge0 CE 1.13.1 + ioi/isolate v2.0

def patch_file!(path)
  content = File.read(path)
  updated = yield(content.dup)
  File.write(path, updated)
  puts "[patch-judge0] Successfully patched #{path}"
end

# 1. Patch /api/app/jobs/isolate_job.rb
patch_file!('/api/app/jobs/isolate_job.rb') do |src|
  init_target = '    @workdir = `isolate #{cgroups} -b #{box_id} --init`.chomp'
  raise "Expected init line not found in isolate_job.rb" unless src.include?(init_target)

  init_replacement = <<~'RUBY'.chomp
        @workdir = `isolate #{cgroups} -b #{box_id} --init`.to_s.strip
        raise "Sandbox initialization failed for box #{box_id}." unless $?.success? && !@workdir.empty? && Dir.exist?(@workdir)
  RUBY
  src.sub!(init_target, init_replacement)

  timing_line = '    #{submission.enable_per_process_and_thread_time_limit ? (cgroups.present? ? "--no-cg-timing" : "") : "--cg-timing"} \\' + "\n"
  timing_occurrences = src.scan(timing_line).length
  raise "Expected 3 timing lines in isolate_job.rb, found #{timing_occurrences}" unless timing_occurrences == 3

  src.gsub!(timing_line, '')

  cleanup_target = "  def cleanup(raise_exception = true)\n    fix_permissions"
  raise "Expected cleanup definition not found in isolate_job.rb" unless src.include?(cleanup_target)

  cleanup_replacement = <<~'RUBY'.chomp
  def cleanup(raise_exception = true)
    return unless @workdir && !@workdir.empty? && Dir.exist?(@workdir)
    fix_permissions
  RUBY
  src.sub!(cleanup_target, cleanup_replacement)

  src
end

# 2. Silence container stdout secret echoing in /api/scripts/server and /api/scripts/workers
['/api/scripts/server', '/api/scripts/workers'].each do |script_path|
  patch_file!(script_path) do |src|
    target = 'export | sudo tee /api/environment'
    raise "Expected export line not found in #{script_path}" unless src.include?(target)

    unless src.include?('export | sudo tee /api/environment >/dev/null')
      src.sub!(target, 'export | sudo tee /api/environment >/dev/null')
    end
    src
  end
end
