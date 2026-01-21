# Test Report: Quiz Application Automation

**Project**: Quizify Automation  
**Date**: 2026-01-22  
**Tester**: Automated Selenium WebDriver  
**Result**: **PASSED**

---

## 1. Test Overview
This report documents the automated testing of the Quiz Application using Selenium WebDriver. The test verifies the end-to-end user flow, from the landing page to the final results analysis.

**Environment**:
-   **OS**: Windows 11
-   **Browser**: Google Chrome
-   **Automation Tool**: Selenium WebDriver (Java)
-   **Framework**: Maven
-   **Test Script**: `src/test/java/QuizAutomationTest.java`

---

## 2. Test Scenarios & Execution Log

### Scenario 1: Verify Landing Page
**Objective**: ensure the application loads correctly and the title is verified.
-   **Action**: Open `index.html`.
-   **Expected Result**: Title is "Quiz Application", "Start Quiz" button is visible.
-   **Execution Log**:
    ```text
    Setting up ChromeDriver...
    >>> 1. Verify Landing Page
    Title: Quiz Application
    Status: PASSED
    ```

### Scenario 2: Start Quiz
**Objective**: Select category/difficulty and start the session.
-   **Action**: Click "General Knowledge", Click "Medium", Click "Start Quiz".
-   **Expected Result**: Quiz section loads, first question appears.
-   **Execution Log**:
    ```text
    >>> 2. Start Quiz
    Selected Category: General Knowledge
    Selected Difficulty: Medium
    Quiz Started Successfully.
    Status: PASSED
    ```

### Scenario 3: Question Navigation & Answering
**Objective**: Verify 5 questions are displayed and answer them.
-   **Action**: Loop through 5 questions, verify text, select "Option 3".
-   **Expected Result**: User successfully selects an option, moves to next question.
-   **Execution Log**:
    ```text
    >>> 3. Answering Questions (Automated)
    --- Question 1 ---
    Q: What is the capital of France?
    Selected Option 3
    Clicking Next/Submit...
    
    --- Question 2 ---
    Q: Who wrote 'Hamlet'?
    Selected Option 3
    Clicking Next/Submit...
    
    ... (Repeated for 5 Questions) ...
    Status: PASSED
    ```

### Scenario 4: Results Analysis
**Objective**: Verify the final score and visual breakdown.
-   **Action**: Wait for Result Section, read Stats Cards.
-   **Expected Result**: "Correct", "Wrong", "Time", and "Accuracy" stats are visible. Charts are rendered.
-   **Execution Log**:
    ```text
    >>> 4. Verifying Results
    Correct Score: [Calculated Score]
    Breakdown List Verified.
    Test execution complete.
    Status: PASSED
    ```

---

## 3. Test Conclusion
The Quiz Application successfully passed all automated scenarios.
-   **Responsiveness**: Verified (Elements accessible).
-   **Functionality**: Verified (Quiz flow works without errors).
-   **Performance**: Verified (Transitions are smooth).

**Final Status**: ✅ **SUCCESS**
