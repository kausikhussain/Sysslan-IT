/**
 * Client-side Contact Form Validation, Live Character Aid & Demo Submission (L4.T3)
 * Validates Full Name, Email format, and Message minimum length without transmitting data.
 */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MIN_MESSAGE_LENGTH = 12;

export function initContactForm() {
  const form = document.getElementById("contact-form");
  const successBox = document.getElementById("contact-success");
  const resetBtn = document.getElementById("contact-reset");
  const summaryName = document.getElementById("contact-success-name");
  const charCountEl = document.getElementById("contact-char-count");
  const messageInput = document.getElementById("contact-message");

  if (!form || !successBox) return;

  function updateCharCounter() {
    if (!charCountEl || !messageInput) return;
    const len = messageInput.value.trim().length;
    charCountEl.textContent =
      len >= MIN_MESSAGE_LENGTH
        ? `${len} chars \u2713`
        : `${len} / ${MIN_MESSAGE_LENGTH} min chars`;
  }

  if (messageInput) {
    messageInput.addEventListener("input", updateCharCounter);
    updateCharCounter();
  }

  const fields = [
    {
      input: document.getElementById("contact-name"),
      errorEl: document.getElementById("contact-name-error"),
      validate(value) {
        if (!value.trim()) return "Please enter your full name.";
        if (value.trim().length < 2) return "Name must be at least 2 characters.";
        return "";
      }
    },
    {
      input: document.getElementById("contact-email"),
      errorEl: document.getElementById("contact-email-error"),
      validate(value) {
        const trimmed = value.trim();
        if (!trimmed) return "Please enter an email address.";
        if (!EMAIL_PATTERN.test(trimmed)) return "Please enter a valid email address (e.g. name@example.com).";
        return "";
      }
    },
    {
      input: messageInput,
      errorEl: document.getElementById("contact-message-error"),
      validate(value) {
        const trimmed = value.trim();
        if (!trimmed) return "Please write a brief inquiry message.";
        if (trimmed.length < MIN_MESSAGE_LENGTH) {
          return `Please provide at least ${MIN_MESSAGE_LENGTH} characters (${trimmed.length}/${MIN_MESSAGE_LENGTH}).`;
        }
        return "";
      }
    }
  ].filter((f) => f.input && f.errorEl);

  function setFieldError(field, message) {
    field.errorEl.textContent = message;
    if (message) {
      field.input.setAttribute("aria-invalid", "true");
    } else {
      field.input.removeAttribute("aria-invalid");
    }
  }

  fields.forEach((field) => {
    field.input.addEventListener("input", () => {
      if (field.input.getAttribute("aria-invalid") === "true") {
        setFieldError(field, field.validate(field.input.value));
      }
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    let firstInvalidInput = null;

    fields.forEach((field) => {
      const errorMsg = field.validate(field.input.value);
      setFieldError(field, errorMsg);
      if (errorMsg && !firstInvalidInput) {
        firstInvalidInput = field.input;
      }
    });

    if (firstInvalidInput) {
      firstInvalidInput.focus();
      return;
    }

    const nameValue = fields[0]?.input.value.trim() || "visitor";
    if (summaryName) {
      summaryName.textContent = nameValue;
    }

    form.hidden = true;
    successBox.hidden = false;
    successBox.focus();
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      form.reset();
      fields.forEach((field) => setFieldError(field, ""));
      updateCharCounter();
      successBox.hidden = true;
      form.hidden = false;
      fields[0]?.input.focus();
    });
  }
}
