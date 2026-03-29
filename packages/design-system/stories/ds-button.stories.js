const render = ({ label, variant, size, disabled, fullWidth }) => {
  const el = document.createElement('ds-button');
  el.textContent = label;

  if (variant) el.setAttribute('variant', variant);
  if (size) el.setAttribute('size', size);
  if (disabled) el.setAttribute('disabled', '');
  if (fullWidth) el.setAttribute('full-width', '');

  return el;
};

export default {
  title: 'Components/DS Button',
  tags: ['autodocs'],
  render,
  argTypes: {
    label: { control: 'text' },
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'danger']
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg']
    },
    disabled: { control: 'boolean' },
    fullWidth: { control: 'boolean', name: 'full-width' }
  }
};

export const Primary = {
  args: {
    label: 'Simpan',
    variant: 'primary',
    size: 'md',
    disabled: false,
    fullWidth: false
  }
};

export const Secondary = {
  args: {
    label: 'Batal',
    variant: 'secondary',
    size: 'md',
    disabled: false,
    fullWidth: false
  }
};

export const Danger = {
  args: {
    label: 'Hapus',
    variant: 'danger',
    size: 'md',
    disabled: false,
    fullWidth: false
  }
};

export const Disabled = {
  args: {
    label: 'Tidak Aktif',
    variant: 'primary',
    size: 'md',
    disabled: true,
    fullWidth: false
  }
};