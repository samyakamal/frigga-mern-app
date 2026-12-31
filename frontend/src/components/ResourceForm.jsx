import React, { useState } from 'react';

const ENVIRONMENTS = ['Production', 'Staging', 'Development', 'QA'];
const STATUSES = ['Healthy', 'Degraded', 'Down'];

const isValidUrl = (url) => {
  try {
    // eslint-disable-next-line no-new
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

const initialForm = {
  name: '',
  url: '',
  environment: 'Production',
  region: '',
  owner: '',
  status: 'Healthy',
  notes: '',
};

const validate = (form) => {
  const errors = {};
  if (!form.name || !form.name.trim()) errors.name = 'Name is required.';
  if (!form.url || !form.url.trim()) errors.url = 'URL is required.';
  else if (!isValidUrl(form.url)) errors.url = 'Please enter a valid URL (e.g., https://example.com).';
  if (!form.environment) errors.environment = 'Please select an environment.';
  if (!form.region || !form.region.trim()) errors.region = 'Region is required.';
  if (!form.owner || !form.owner.trim()) errors.owner = 'Owner is required.';
  if (!form.status) errors.status = 'Please select a status.';
  return errors;
};

const ResourceForm = ({ mode, initialData, onSubmit, onClose }) => {
  const [form, setForm] = useState(initialData || initialForm);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate(form);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;
    onSubmit({ ...form, notes: form.notes || undefined });
  };

  const inputClass = (field) =>
    `form-input ${errors[field] ? 'input-error' : ''}`;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>{mode === 'create' ? 'Add Resource' : 'Edit Resource'}</h3>
          <button className="btn-icon modal-close" onClick={onClose} aria-label="Close">
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-row">
            <div className="form-group">
              <label>Name *</label>
              <input
                type="text"
                name="name"
                className={inputClass('name')}
                value={form.name}
                onChange={handleChange}
              />
              {errors.name && <span className="field-error">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label>URL *</label>
              <input
                type="text"
                name="url"
                className={inputClass('url')}
                value={form.url}
                onChange={handleChange}
              />
              {errors.url && <span className="field-error">{errors.url}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Environment *</label>
              <select name="environment" className={inputClass('environment')} value={form.environment} onChange={handleChange}>
                {ENVIRONMENTS.map((env) => (
                  <option key={env} value={env}>{env}</option>
                ))}
              </select>
              {errors.environment && <span className="field-error">{errors.environment}</span>}
            </div>

            <div className="form-group">
              <label>Status *</label>
              <select name="status" className={inputClass('status')} value={form.status} onChange={handleChange}>
                {STATUSES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              {errors.status && <span className="field-error">{errors.status}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Region *</label>
              <input
                type="text"
                name="region"
                className={inputClass('region')}
                value={form.region}
                onChange={handleChange}
              />
              {errors.region && <span className="field-error">{errors.region}</span>}
            </div>

            <div className="form-group">
              <label>Owner *</label>
              <input
                type="text"
                name="owner"
                className={inputClass('owner')}
                value={form.owner}
                onChange={handleChange}
              />
              {errors.owner && <span className="field-error">{errors.owner}</span>}
            </div>
          </div>

          <div className="form-group">
            <label>Notes</label>
            <textarea
              name="notes"
              value={form.notes}
              onChange={handleChange}
              rows={3}
            />
          </div>

          <div className="form-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              {mode === 'create' ? 'Add Resource' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ResourceForm;