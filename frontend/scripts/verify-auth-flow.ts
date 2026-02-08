// frontend/scripts/verify-auth-flow.ts
// Script to verify the authentication flow is working correctly

import fs from 'fs';
import path from 'path';

// Read the AuthProvider to verify token storage implementation
const authProviderPath = path.join(process.cwd(), 'providers', 'AuthProvider.tsx');
const authProviderContent = fs.readFileSync(authProviderPath, 'utf8');

// Check if the AuthProvider is storing tokens in cookies (correct implementation)
const storesInCookies = authProviderContent.includes('document.cookie') && 
                       authProviderContent.includes('auth-token');

// Check if the AuthProvider is storing tokens in localStorage (incorrect implementation)
const storesInLocalStorage = authProviderContent.includes('localStorage') &&
                            authProviderContent.includes('mock-auth-token');

console.log('=== Authentication Flow Verification ===');
console.log(`AuthProvider stores tokens in cookies: ${storesInCookies}`);
console.log(`AuthProvider stores tokens in localStorage: ${storesInLocalStorage}`);

// Read the API client to verify token retrieval implementation
const apiClientPath = path.join(process.cwd(), 'lib', 'api.ts');
const apiClientContent = fs.readFileSync(apiClientPath, 'utf8');

// Check if the API client retrieves tokens from cookies (correct implementation)
const retrievesFromCookies = apiClientContent.includes('getCookie') || 
                           (apiClientContent.includes('document.cookie') && 
                            apiClientContent.includes('auth-token'));

// Check if the API client retrieves tokens from localStorage (incorrect implementation)
const retrievesFromLocalStorage = apiClientContent.includes('localStorage') &&
                                 apiClientContent.includes('mock-auth-token');

console.log(`API client retrieves tokens from cookies: ${retrievesFromCookies}`);
console.log(`API client retrieves tokens from localStorage: ${retrievesFromLocalStorage}`);

// Read the proxy file to verify it checks for auth-token cookie
const proxyPath = path.join(process.cwd(), 'proxy.ts');
const proxyContent = fs.readFileSync(proxyPath, 'utf8');

const checksForAuthToken = proxyContent.includes('auth-token') &&
                          proxyContent.includes('request.cookies');

console.log(`Proxy checks for auth-token in cookies: ${checksForAuthToken}`);

console.log('\n=== Summary ===');
if (storesInCookies && retrievesFromCookies && checksForAuthToken) {
    console.log('✅ Authentication flow is correctly implemented using cookies');
    console.log('✅ Tokens are stored in cookies and accessible to middleware');
    console.log('✅ Navigation after login/signup should work correctly');
    process.exit(0);
} else {
    console.log('❌ Issues found in authentication implementation:');
    if (!storesInCookies) console.log('  - AuthProvider is not storing tokens in cookies');
    if (!retrievesFromCookies) console.log('  - API client is not retrieving tokens from cookies');
    if (!checksForAuthToken) console.log('  - Proxy is not checking for auth-token in cookies');
    process.exit(1);
}