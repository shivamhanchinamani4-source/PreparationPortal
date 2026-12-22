# PrepLaunch Judge0 CE 1.13.1 + ioi/isolate v2.0 (cgroup v2)
FROM judge0/judge0:1.13.1

USER root

# Pin ioi/isolate to official v2.0 release (uses -lcap only; native cgroup v2 support)
ARG ISOLATE_REF=v2.0

RUN set -eux; \
    tmp_dir=$(mktemp -d); \
    git clone --depth 1 --branch "${ISOLATE_REF}" https://github.com/ioi/isolate.git "${tmp_dir}/isolate"; \
    make -C "${tmp_dir}/isolate" isolate; \
    install -m 4755 -o root -g root "${tmp_dir}/isolate/isolate" /usr/local/bin/isolate; \
    rm -rf "${tmp_dir}"; \
    mkdir -p /run/isolate/locks; \
    chmod 0755 /run/isolate /run/isolate/locks

COPY isolate.conf /usr/local/etc/isolate
COPY start-cgv2.sh /usr/local/bin/start-cgv2.sh
COPY patch-judge0.rb /tmp/patch-judge0.rb

RUN set -eux; \
    sed -i 's/\r$//' /usr/local/etc/isolate /usr/local/bin/start-cgv2.sh /tmp/patch-judge0.rb; \
    chmod 0644 /usr/local/etc/isolate; \
    chmod 0755 /usr/local/bin/start-cgv2.sh; \
    ruby /tmp/patch-judge0.rb; \
    ruby -c /api/app/jobs/isolate_job.rb; \
    bash -n /api/scripts/server; \
    bash -n /api/scripts/workers; \
    bash -n /usr/local/bin/start-cgv2.sh; \
    rm -f /tmp/patch-judge0.rb

USER judge0
