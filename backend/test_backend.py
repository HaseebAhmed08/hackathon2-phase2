import requests
import json
from datetime import datetime

# Base URL for the backend
BASE_URL = "http://localhost:8000"

def test_health():
    """Test the health endpoint"""
    try:
        response = requests.get(f"{BASE_URL}/health")
        print(f"Health Check: {response.status_code}")
        print(f"Response: {response.json()}")
        return response.status_code == 200
    except Exception as e:
        print(f"Health check failed: {e}")
        return False

def test_unauthorized_access():
    """Test that endpoints require authentication"""
    try:
        response = requests.get(f"{BASE_URL}/api/tasks")
        print(f"Unauthorized Access Test: {response.status_code}")
        # Should return 403 or 401 since no auth header is provided
        return response.status_code in [401, 403]
    except Exception as e:
        print(f"Unauthorized access test failed: {e}")
        return False

def test_invalid_token():
    """Test with an invalid token"""
    try:
        headers = {
            "Authorization": "Bearer invalid_token",
            "Content-Type": "application/json"
        }
        response = requests.get(f"{BASE_URL}/api/tasks", headers=headers)
        print(f"Invalid Token Test: {response.status_code}")
        # Should return 401 for invalid token
        return response.status_code == 401
    except Exception as e:
        print(f"Invalid token test failed: {e}")
        return False

if __name__ == "__main__":
    print("Testing Backend Functionality...")
    print("="*50)
    
    # Test 1: Health check
    print("\n1. Testing Health Endpoint:")
    health_ok = test_health()
    print(f"Health test passed: {health_ok}")
    
    # Test 2: Unauthorized access
    print("\n2. Testing Unauthorized Access:")
    unauthorized_ok = test_unauthorized_access()
    print(f"Unauthorized access test passed: {unauthorized_ok}")
    
    # Test 3: Invalid token
    print("\n3. Testing Invalid Token:")
    invalid_token_ok = test_invalid_token()
    print(f"Invalid token test passed: {invalid_token_ok}")
    
    print("\n" + "="*50)
    print("Test Summary:")
    print(f"- Health endpoint working: {health_ok}")
    print(f"- Authentication required: {unauthorized_ok}")
    print(f"- Invalid token rejected: {invalid_token_ok}")
    
    if health_ok and unauthorized_ok and invalid_token_ok:
        print("\n✓ Backend is running correctly with proper security!")
        print("✓ You can now test with valid JWT tokens from the frontend")
    else:
        print("\n✗ Some tests failed - please check the backend configuration")