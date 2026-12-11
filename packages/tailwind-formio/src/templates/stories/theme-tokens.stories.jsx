import React from "react";

export default {
  title: "Formiojs/Theme tokens",
  argTypes: {},
  parameters: {
    docs: {
      source: {
        type: "code"
      }
    }
  }
};

/*
 * A design system with its own tokens: a 1px spacing scale, another font and its own palette.
 * It maps the `--formio-*` tokens to its values, and its `--spacing` does not change the Form.io elements.
 */
const designSystem = `
.design-system {
  --spacing: 1px;
  --ds-blue: oklch(45% 0.24 265);
  --ds-blue-light: oklch(93% 0.04 265);
  --ds-violet: oklch(50% 0.2 300);
  --ds-red: oklch(55% 0.22 25);
  --ds-green: oklch(55% 0.15 150);
  --ds-grey-light: oklch(92% 0 0);
  --ds-grey: oklch(70% 0 0);
  --ds-grey-dark: oklch(30% 0 0);

  --formio-font-family: ui-monospace, Menlo, monospace;
  --formio-color-primary: var(--ds-blue);
  --formio-color-primary-50: var(--ds-blue-light);
  --formio-color-primary-600: var(--ds-blue);
  --formio-color-secondary: var(--ds-violet);
  --formio-color-secondary-500: var(--ds-violet);
  --formio-color-gray-200: var(--ds-grey-light);
  --formio-color-gray-300: var(--ds-grey-light);
  --formio-color-gray-400: var(--ds-grey);
  --formio-color-gray-700: var(--ds-grey-dark);
  --formio-color-gray-800: var(--ds-grey-dark);
  --formio-color-danger-100: color-mix(in oklab, var(--ds-red) 10%, white);
  --formio-color-danger-200: color-mix(in oklab, var(--ds-red) 25%, white);
  --formio-color-danger-600: var(--ds-red);
  --formio-color-danger-900: var(--ds-red);
  --formio-color-success-100: color-mix(in oklab, var(--ds-green) 10%, white);
  --formio-color-success-200: color-mix(in oklab, var(--ds-green) 25%, white);
  --formio-color-success-600: var(--ds-green);
  --formio-color-success-900: var(--ds-green);
  --formio-radius-sm: 0;
  --formio-radius-md: 0;
}
`;

const Elements = () => (
  <div>
    <div className='alert alert-success' role='alert'>
      Your form has been saved.
    </div>
    <div className='alert alert-danger' role='alert'>
      Please fix the errors below.
    </div>
    <div className='form-group'>
      <label className='col-form-label' htmlFor='firstName'>
        First name
      </label>
      <input id='firstName' className='form-control' placeholder='Enter your first name' />
    </div>
    <div className='form-group'>
      <button className='btn btn-primary' type='button'>
        Submit
      </button>{" "}
      <button className='btn btn-secondary' type='button'>
        Cancel
      </button>{" "}
      <button className='btn btn-danger' type='button'>
        Delete
      </button>
    </div>
    <nav aria-label='Pagination'>
      <ul className='pagination'>
        <li className='page-item'>
          <button className='page-link' type='button'>
            1
          </button>
        </li>
        <li className='page-item active' aria-current='page'>
          <button className='page-link' type='button'>
            2
          </button>
        </li>
        <li className='page-item'>
          <button className='page-link' type='button'>
            3
          </button>
        </li>
      </ul>
    </nav>
  </div>
);

export const Sandbox = () => {
  return (
    <div className='grid grid-cols-2' style={{ gap: "2rem" }}>
      <style>{designSystem}</style>
      <section>
        <h3>Default tokens</h3>
        <Elements />
      </section>
      <section className='design-system'>
        <h3>Tokens mapped to a design system</h3>
        <Elements />
      </section>
    </div>
  );
};

Sandbox.args = {};
