import React, { useState } from 'react';
import { TextField, Button, Grid, Box, Alert } from '@mui/material';
import jobService from '../../services/jobService';

const initialState = {
  job_title: '',
  company_name: '',
  location: '',
  description: '',
  contract_type: '',
  salary: '',
  experience_years: '',
  country: '',
  sector: '',
  education_level: '',
  availability: '',
  languages: ''
};

const CompanyJobForm = ({ onSuccess }) => {
  const [formData, setFormData] = useState(initialState);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      const response = await jobService.createJob(formData);
      onSuccess(response.data.message);
      setFormData(initialState);
    } catch (err) {
      setError(err.response?.data?.error || 'Submission failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ mb: 3 }}>
      <Grid container spacing={2}>
        {Object.entries(initialState).map(([key]) => (
          <Grid item xs={12} sm={6} key={key}>
            <TextField
              name={key}
              label={key.replace('_', ' ').toUpperCase()}
              fullWidth
              value={formData[key]}
              onChange={handleChange}
              required={key === 'job_title' || key === 'company_name'}
            />
          </Grid>
        ))}
      </Grid>
      {error && <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>}
      <Button type="submit" variant="contained" sx={{ mt: 2 }} disabled={submitting}>
        {submitting ? 'Submitting...' : 'Submit Job'}
      </Button>
    </Box>
  );
};

export default CompanyJobForm;
