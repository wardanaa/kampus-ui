import { BaseElement } from '../base-element.js';

/**
 * Button design system.
 *
 * @tag ds-button
 * @summary Tombol standar untuk design system internal.
 * @attr {string} variant - primary | secondary | danger
 * @attr {string} size - sm | md | lg
 * @attr {boolean} disabled - menonaktifkan tombol
 * @attr {boolean} full-width - membuat tombol memenuhi lebar container
 * @slot - konten label tombol
 * @csspart button - elemen button internal
 * @fires ds-click - event saat tombol aktif diklik
 */
export class DSButton extends BaseElement {
  static get observedAttributes() {
    return ['variant', 'size', 'disabled', 'full-width'];
  }

  get variant() {
    return this.getAttribute('variant') ?? 'primary';
  }

  get size() {
    return this.getAttribute('size') ?? 'md';
  }

  get disabled() {
    return this.hasAttribute('disabled');
  }

  get fullWidth() {
    return this.hasAttribute('full-width');
  }

  connectedCallback() {
    super.connectedCallback();
    this.shadowRoot?.addEventListener('click', this.handleShadowClick);
  }

  disconnectedCallback() {
    this.shadowRoot?.removeEventListener('click', this.handleShadowClick);
  }

  handleShadowClick = (event) => {
    const target = event.composedPath()[0];

    if (!(target instanceof HTMLButtonElement)) return;
    if (this.disabled) {
      event.preventDefault();
      return;
    }

    this.dispatchEvent(new CustomEvent('ds-click', {
      bubbles: true,
      composed: true,
      detail: {
        variant: this.variant,
        size: this.size
      }
    }));
  };

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: inline-block;
          width: ${this.fullWidth ? '100%' : 'auto'};
        }

        button {
          width: 100%;
          border: none;
          border-radius: var(--ds-radius-md);
          font-family: var(--ds-font-family);
          font-weight: 600;
          cursor: pointer;
          outline: none;
          transition:
            background var(--ds-transition-fast),
            transform var(--ds-transition-fast),
            box-shadow var(--ds-transition-fast),
            border-color var(--ds-transition-fast);
        }

        button:focus-visible {
          box-shadow: 0 0 0 4px var(--ds-color-focus);
        }

        button:active:not(:disabled) {
          transform: translateY(1px);
        }

        button:disabled {
          cursor: not-allowed;
          opacity: 0.6;
        }

        .primary {
          background: var(--ds-color-primary);
          color: white;
        }

        .primary:hover:not(:disabled) {
          background: var(--ds-color-primary-hover);
        }

        .primary:active:not(:disabled) {
          background: var(--ds-color-primary-active);
        }

        .secondary {
          background: var(--ds-color-surface);
          color: var(--ds-color-text);
          border: 1px solid var(--ds-color-border);
        }

        .secondary:hover:not(:disabled) {
          background: var(--ds-color-surface-muted);
        }

        .danger {
          background: var(--ds-color-danger);
          color: white;
        }

        .sm {
          font-size: var(--ds-font-size-sm);
          padding: 8px 12px;
        }

        .md {
          font-size: var(--ds-font-size-md);
          padding: 10px 16px;
        }

        .lg {
          font-size: var(--ds-font-size-lg);
          padding: 12px 20px;
        }
      </style>

      <button
        type="button"
        part="button"
        class="${this.variant} ${this.size}"
        ${this.disabled ? 'disabled aria-disabled="true"' : 'aria-disabled="false"'}
      >
        <slot>Button</slot>
      </button>
    `;
  }
}

export function defineDSButton(tagName = 'ds-button') {
  if (!customElements.get(tagName)) {
    customElements.define(tagName, DSButton);
  }
}

defineDSButton();