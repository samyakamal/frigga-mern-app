import React, { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import SearchFilters from './components/SearchFilters';
import ResourceTable from './components/ResourceTable';
import ResourceForm from './components/ResourceForm';
import {
  getResources,
  createResource,
  updateResource,
  deleteResource,
} from './api/resources';
import './App.css';

const App = () => {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Search / filter state
  const [search, setSearch] = useState('');
  const [environment, setEnvironment] = useState('all');
  const [status, setStatus] = useState('all');

  // Form state
  const [formMode, setFormMode] = useState('create'); // 'create' | 'edit'
  const [formVisible, setFormVisible] = useState(false);
  const [formData, setFormData] = useState(null); // holds resource being edited

  // Fetch resources from backend
  useEffect(() => {
    setLoading(true);
    const loadResources = async () => {
      try {
        const data = await getResources({ search, environment, status });
        setResources(data);
        setError('');
      } catch (err) {
        setError(err.message || 'Failed to load resources.');
      } finally {
        setLoading(false);
      }
    };
    loadResources();
  }, [search, environment, status]);

  // Add or update a resource
  const handleFormSubmit = async (data) => {
    setLoading(true);
    try {
      if (formMode === 'edit' && formData) {
        await updateResource(formData._id, data);
      } else {
        await createResource(data);
      }
      setFormVisible(false);
      setFormMode('create');
      // Refresh the list
      const loadResources = async () => {
        try {
          const data = await getResources({ search, environment, status });
          setResources(data);
          setError('');
        } catch (err) {
          setError(err.message || 'Failed to reload resources.');
        } finally {
          setLoading(false);
        }
      };
      loadResources();
    } catch (err) {
      setError(err.message || 'Failed to save resource.');
      setLoading(false);
    }
  };

  // Open form to add a new resource
  const handleAdd = () => {
    setFormMode('create');
    setFormVisible(true);
  };

  // Open form to edit an existing resource
  const handleEdit = async (resource) => {
    setFormMode('edit');
    setFormData(resource);
    setFormVisible(true);
  };

  // Delete a resource
  const handleDelete = async (id) => {
    setLoading(true);
    try {
      await deleteResource(id);
      // Refresh the list
      const loadResources = async () => {
        try {
          const data = await getResources({ search, environment, status });
          setResources(data);
          setError('');
        } catch (err) {
          setError(err.message || 'Failed to reload resources after deletion.');
        } finally {
          setLoading(false);
        }
      };
      loadResources();
    } catch (err) {
      setError(err.message || 'Failed to delete resource.');
      setLoading(false);
    }
  };

  // If there's an API error, show it persistently
  if (error) {
    return (
      <section className="app">
        <div className="error-banner">{error}</div>
      </section>
    );
  }

  return (
    <section className="app">
      {/* Header */}
      <header className="app-header">
        <div className="header-content">
          <div>
            <h1>Cloud Resource / Environment Monitor Log</h1>
            <p>Monitor and manage your cloud resources across environments.</p>
          </div>
          <button className="btn-primary btn-add" onClick={handleAdd}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            Add Resource
          </button>
        </div>
      </header>

      {/* Dashboard */}
      <Dashboard resources={resources} />

      {/* Search & Filters */}
      <SearchFilters
        search={search}
        environment={environment}
        status={status}
        onChange={(key, value) => {
          if (key === 'reset') {
            setSearch('');
            setEnvironment('all');
            setStatus('all');
          } else if (key === 'search') {
            setSearch(value);
          } else if (key === 'environment') {
            setEnvironment(value);
          } else if (key === 'status') {
            setStatus(value);
          }
        }}
      />

      {/* Resource Table */}
      <ResourceTable
        resources={resources}
        loading={loading}
        error={error}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {/* Resource Form Modal */}
      {formVisible && (
        <ResourceForm
          mode={formMode}
          initialData={formData || null}
          onSubmit={handleFormSubmit}
          onClose={() => {
            setFormVisible(false);
            setFormMode('create');
            setFormData(null);
          }}
        />
      )}
    </section>
  );
};

export default App;