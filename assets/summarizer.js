(function () {
  "use strict";

  function goHash(hash) {
    var next = "#" + hash;
    if (window.location.hash !== next) {
      window.location.hash = next;
    } else {
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    }
  }

  function closeModalIfOpen() {
    var modal = document.getElementById("modal");
    if (modal && !modal.hidden) {
      var closeBtn = modal.querySelector("[data-close]");
      if (closeBtn) closeBtn.click();
    }
  }

  function openPicker(subjects, defaultSubjectId) {
    closeModalIfOpen();
    var targetId = defaultSubjectId;
    if (!targetId && Array.isArray(subjects) && subjects.length) {
      targetId = subjects[0] && subjects[0].id;
    }
    goHash(targetId ? "guides/" + encodeURIComponent(targetId) : "guides");
  }

  function openForSubject(subject) {
    closeModalIfOpen();
    var subjectId = typeof subject === "string" ? subject : subject && subject.id;
    goHash(subjectId ? "guides/" + encodeURIComponent(subjectId) : "guides");
  }

  function openForFile(file, subject) {
    closeModalIfOpen();
    var subjectId = typeof subject === "string" ? subject : subject && subject.id;
    if (!subjectId) {
      goHash("guides");
      return;
    }
    if (window.HubData && window.HubData.loadSubjectGuide && window.HubGuides && window.HubGuides.resolveUnitForFile) {
      Promise.resolve(window.HubData.loadSubjectGuide(undefined, subjectId))
        .then(function (guide) {
          var unitId = window.HubGuides.resolveUnitForFile(guide, file);
          goHash(
            unitId
              ? "guides/" + encodeURIComponent(subjectId) + "/" + encodeURIComponent(unitId)
              : "guides/" + encodeURIComponent(subjectId),
          );
        })
        .catch(function () {
          goHash("guides/" + encodeURIComponent(subjectId));
        });
      return;
    }
    goHash("guides/" + encodeURIComponent(subjectId));
  }

  function close() {
    closeModalIfOpen();
  }

  window.HubSummarizer = {
    openPicker: openPicker,
    openForSubject: openForSubject,
    openForFile: openForFile,
    close: close,
  };
})();
