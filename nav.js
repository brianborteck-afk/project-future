/* nav.js — Shared Navigation + Footer Injection */
(function () {
  const navHTML = `
<nav class="navbar" id="mainNav">
  <div class="nav-container">
    <a href="index.html" class="nav-logo">
      <span class="logo-mark">PF</span>
      Project Future
    </a>
    <div class="nav-links" id="navLinks">
      <div class="nav-item">
        <a href="index.html" class="nav-link home-link">Home</a>
      </div>
      <div class="nav-item">
        <span class="nav-link" style="cursor:pointer" tabindex="0">
          Client
          <svg class="nav-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M6 9l6 6 6-6"/></svg>
        </span>
        <div class="nav-dropdown">
          <div class="nav-dropdown-label">Client Actions</div>
          <a href="submit-client-application.html">Apply as Client</a>
          <a href="create-project.html">Create Project</a>
          <a href="submit-authorization.html">Submit Authorization</a>
          <a href="submit-client-feedback.html">Submit Feedback</a>
        </div>
      </div>
      <div class="nav-item">
        <span class="nav-link" style="cursor:pointer" tabindex="0">
          Applicant
          <svg class="nav-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M6 9l6 6 6-6"/></svg>
        </span>
        <div class="nav-dropdown">
          <div class="nav-dropdown-label">Applicant Actions</div>
          <a href="submit-student-application.html">Apply as Student</a>
          <a href="submit-document-draft.html">Submit Document Draft</a>
          <a href="submit-final-documents.html">Submit Final Documents</a>
        </div>
      </div>
      <div class="nav-item">
        <span class="nav-link" style="cursor:pointer" tabindex="0">
          MC
          <svg class="nav-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M6 9l6 6 6-6"/></svg>
        </span>
        <div class="nav-dropdown">
          <div class="nav-dropdown-label">Managing Committee</div>
          <a href="accept-reject-applicants.html">Review Applicants</a>
          <a href="form-teams.html">Form Teams</a>
          <a href="send-team-message.html">Send Team Message</a>
        </div>
      </div>
      <div class="nav-item">
        <span class="nav-link" style="cursor:pointer" tabindex="0">
          TC
          <svg class="nav-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M6 9l6 6 6-6"/></svg>
        </span>
        <div class="nav-dropdown">
          <div class="nav-dropdown-label">Technical Committee</div>
          <a href="accept-reject-project.html">Review Projects</a>
          <a href="record-interview.html">Record Interview</a>
          <a href="provide-feedback.html">Provide Feedback</a>
        </div>
      </div>
    </div>
    <div class="nav-right" id="navRight">
      <a href="login.html" class="btn-nav-login">Log In</a>
    </div>
    <button class="nav-toggle" id="navToggle" aria-label="Toggle menu">&#9776;</button>
  </div>
</nav>`;

  const footerHTML = `
<footer class="footer">
  <div class="footer-inner">
    <div class="footer-grid">
      <div class="footer-brand">
        <a href="index.html" class="nav-logo" style="margin-bottom:12px">
          <span class="logo-mark">PF</span>
          Project Future
        </a>
        <p>Connecting student developer teams with real-world client projects to create meaningful learning experiences and business solutions.</p>
      </div>
      <div class="footer-col">
        <h5>For Clients</h5>
        <ul>
          <li><a href="submit-client-application.html">Apply as Client</a></li>
          <li><a href="create-project.html">Create a Project</a></li>
          <li><a href="submit-authorization.html">Submit Authorization</a></li>
          <li><a href="submit-client-feedback.html">Submit Feedback</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h5>For Students</h5>
        <ul>
          <li><a href="submit-student-application.html">Apply Now</a></li>
          <li><a href="submit-document-draft.html">Submit Draft</a></li>
          <li><a href="submit-final-documents.html">Final Submission</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h5>Admin</h5>
        <ul>
          <li><a href="accept-reject-project.html">Review Projects</a></li>
          <li><a href="accept-reject-applicants.html">Review Applicants</a></li>
          <li><a href="form-teams.html">Form Teams</a></li>
          <li><a href="login.html">Login</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <span>&copy; 2025 Project Future. All rights reserved.</span>
      <span>Built for real-world impact.</span>
    </div>
  </div>
</footer>`;

  document.addEventListener('DOMContentLoaded', function () {
    // Inject nav at the top of body
    document.body.insertAdjacentHTML('afterbegin', navHTML);
    // Inject footer at the end of body
    document.body.insertAdjacentHTML('beforeend', footerHTML);

    // Mobile toggle
    const toggle = document.getElementById('navToggle');
    const navbar = document.getElementById('mainNav');
    const navLinks = document.getElementById('navLinks');
    const navRight = document.getElementById('navRight');

    if (toggle) {
      toggle.addEventListener('click', function () {
        const isOpen = navbar.classList.toggle('mobile-open');
        if (isOpen) {
          // Also show nav-right below links on mobile
          navLinks.appendChild(navRight);
        } else {
          const container = navbar.querySelector('.nav-container');
          container.appendChild(navRight);
        }
      });
    }

    // Mobile: tap to expand dropdown
    if (window.innerWidth <= 700) {
      document.querySelectorAll('.nav-item > .nav-link, .nav-item > span.nav-link').forEach(function (el) {
        el.addEventListener('click', function () {
          const item = el.closest('.nav-item');
          item.classList.toggle('open');
        });
      });
    }

    // Mark current page link active
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-dropdown a, .home-link').forEach(function (link) {
      const href = link.getAttribute('href');
      if (href === currentPage) {
        link.style.background = 'var(--green-pale)';
        link.style.color = 'var(--green)';
        link.style.fontWeight = '600';
      }
    });
  });
})();
