export const JOB_FIELDS = [
  { name: "job_title", label: "Job Title", required: true },
  { name: "company_name", label: "Company Name", required: true },
  { name: "location", label: "Location" },
  { name: "country", label: "Country" },
  { name: "contract_type", label: "Contract Type" },
  { name: "sector", label: "Sector" },
  { name: "salary", label: "Salary" },
  { name: "experience_years", label: "Experience (years)" },
  { name: "education_level", label: "Education Level" },
  { name: "availability", label: "Availability" },
  { name: "languages", label: "Languages (comma separated)" },
  { name: "description", label: "Description", multiline: true },
];

// Text values for a form, from an existing offer or for a new one.
export const toFormValues = (job = {}) =>
  Object.fromEntries(
    JOB_FIELDS.map(({ name }) => [
      name,
      Array.isArray(job[name]) ? job[name].join(", ") : job[name] ?? "",
    ])
  );
