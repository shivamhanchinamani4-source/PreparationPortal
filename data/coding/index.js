// Master Coding Subjects loader
(function() {
  window.CodingSubjects = {
    c_programming: window.Coding_c_programming,
    cpp: window.Coding_cpp,
    java: window.Coding_java,
    python: window.Coding_python,
    dbms: window.Coding_dbms,
    cse_subjects: window.Coding_cse_subjects,
    sql_practice: window.Coding_sql_practice
  };
  console.log('Loaded Coding Subjects:', Object.keys(window.CodingSubjects));
})();
