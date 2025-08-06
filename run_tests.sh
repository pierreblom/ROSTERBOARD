#!/bin/bash

# Test runner script for Rosterboard project
# This script runs both backend and frontend tests

set -e  # Exit on any error

echo "🧪 Starting Rosterboard Test Suite"
echo "=================================="

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if virtual environment exists
if [ ! -d "venv" ]; then
    print_warning "Virtual environment not found. Creating one..."
    python3 -m venv venv
fi

# Activate virtual environment
print_status "Activating virtual environment..."
source venv/bin/activate

# Install backend dependencies
print_status "Installing backend dependencies..."
pip install -r requirements.txt

# Run backend tests
print_status "Running backend tests..."
cd BE

# Check if pytest is installed
if ! python -c "import pytest" 2>/dev/null; then
    print_error "pytest not found. Installing..."
    pip install pytest pytest-asyncio httpx
fi

# Run backend tests with coverage
print_status "Running backend tests with coverage..."
python -m pytest test_main.py -v --tb=short --cov=. --cov-report=term-missing

# Check if tests passed
if [ $? -eq 0 ]; then
    print_success "Backend tests passed!"
else
    print_error "Backend tests failed!"
    exit 1
fi

cd ..

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    print_error "Node.js is not installed. Please install Node.js to run frontend tests."
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    print_error "npm is not installed. Please install npm to run frontend tests."
    exit 1
fi

# Install frontend dependencies
print_status "Installing frontend dependencies..."
cd frontend

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    print_status "Installing npm dependencies..."
    npm install
fi

# Run frontend tests
print_status "Running frontend tests..."
npm test -- --coverage --watchAll=false

# Check if tests passed
if [ $? -eq 0 ]; then
    print_success "Frontend tests passed!"
else
    print_error "Frontend tests failed!"
    exit 1
fi

cd ..

echo ""
echo "🎉 All tests completed successfully!"
echo "=================================="
print_success "Backend: ✅ Passed"
print_success "Frontend: ✅ Passed"
echo ""
print_status "Test coverage reports have been generated."
print_status "Backend coverage: Check the pytest output above"
print_status "Frontend coverage: Check frontend/coverage/lcov-report/index.html" 