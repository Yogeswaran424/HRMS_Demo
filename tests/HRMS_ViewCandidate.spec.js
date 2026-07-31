// @ts-check
import { test } from '@playwright/test';
import EditCandidateVal from '../BusinessComponents/EditCandidateVal.js';


test('HRMS Edit Candidate', async ({ page }) => {
  const editCandidateVal = new EditCandidateVal(page);
  // Call the method to validate viewing a candidate
  await editCandidateVal.valViewCandidate();


});