// src/lib/test-google-sheets.js
import { saveToGoogleSheet } from './googleSheets';

async function testGoogleSheets() {
  try {
    console.log('Testing Google Sheets connection...');
    
    const testData = {
      document: 'Test Document',
      name: 'Test User',
      email: 'test@example.com',
      phone: '628123456789'
    };
    
    const result = await saveToGoogleSheet(testData);
    console.log('Test successful:', result);
    return true;
  } catch (error) {
    console.error('Test failed:', error.message);
    return false;
  }
}

export { testGoogleSheets };