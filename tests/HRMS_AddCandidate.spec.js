// @ts-check
import { test } from '@playwright/test';
import AddCandidateVal from '../BusinessComponents/AddCandidateVal.js';

  
test('HRMS Add Candidate', async ({ page }) => {
  const addCandidateVal = new AddCandidateVal(page);
  await addCandidateVal.valAddCandidate();
});