import { fireEvent } from '@testing-library/dom';
import { describe, it, expect, vi } from 'vitest';
import '../src/components/button/ds-button.js';

describe('ds-button', () => {
  it('render slot content', () => {
    document.body.innerHTML = `<ds-button>Simpan</ds-button>`;

    const host = document.querySelector('ds-button');
    const button = host.shadowRoot.querySelector('button');

    expect(button).not.toBeNull();
    expect(button.textContent.trim()).toBe('Simpan');
  });

  it('dispatch ds-click saat aktif', () => {
    document.body.innerHTML = `<ds-button>Simpan</ds-button>`;

    const host = document.querySelector('ds-button');
    const button = host.shadowRoot.querySelector('button');
    const handler = vi.fn();

    host.addEventListener('ds-click', handler);
    fireEvent.click(button);

    expect(handler).toHaveBeenCalledTimes(1);
    expect(handler.mock.calls[0][0].detail).toEqual({
      variant: 'primary',
      size: 'md'
    });
  });

  it('tidak dispatch ds-click saat disabled', () => {
    document.body.innerHTML = `<ds-button disabled>Simpan</ds-button>`;

    const host = document.querySelector('ds-button');
    const button = host.shadowRoot.querySelector('button');
    const handler = vi.fn();

    host.addEventListener('ds-click', handler);
    fireEvent.click(button);

    expect(button.disabled).toBe(true);
    expect(handler).not.toHaveBeenCalled();
  });

  it('menerapkan variant dan size dari attribute', () => {
    document.body.innerHTML = `<ds-button variant="danger" size="lg">Hapus</ds-button>`;

    const host = document.querySelector('ds-button');
    const button = host.shadowRoot.querySelector('button');

    expect(button.className).toContain('danger');
    expect(button.className).toContain('lg');
  });
});