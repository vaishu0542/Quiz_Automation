# Quiz Automation Project

This project contains a **Web Quiz Application** and a **Selenium Automation Test Suite**.

## 🚀 1. Run the Web Application
To play the quiz manually:
1.  Navigate to the project folder: `C:\Users\Hp\Quiz_Automation`
2.  Double-click **`index.html`** to open it in your browser.
3.  Select a Category and Difficulty to start.

---

## 🤖 2. Run the Automation Test
The test script `QuizAutomationTest.java` automatically runs the quiz and verifies the results.

### Option A: Using an IDE (Recommended)
**Prerequisite**: IntelliJ IDEA or Eclipse.

1.  **Open the Project**:
    *   **IntelliJ**: File > Open > Select `C:\Users\Hp\Quiz_Automation` > Open as Project.
    *   **Eclipse**: File > Import > Existing Maven Projects > Select folder.
2.  **Load Dependencies**:
    *   The IDE should automatically detect `pom.xml` and download Selenium/WebDriverManager libraries.
    *   If not, right-click `pom.xml` > Maven > Reload Project.
3.  **Run the Test**:
    *   Navigate to `src/test/java/QuizAutomationTest.java`.
    *   Right-click the file > **Run 'QuizAutomationTest.main()'**.

---

## 📈 3. Test Reporting
A detailed test report is generated after execution involved verifying:
1.  **Landing Page**: Title validation ("Quiz Application").
2.  **Quiz Start**: Category/Difficulty selection.
3.  **Question Flow**: Automated answering of 5 questions.
4.  **Results**: Validation of Score, Charts, and Breakdown.

**View the full report here:** [TEST_REPORT.md](TEST_REPORT.md)

### Option B: Using Command Line (Requires Maven)
If you have Maven (`mvn`) installed:

1.  Open Command Prompt / Terminal in the project folder.
2.  Run:
    ```bash
    mvn clean test
    ```
    *(Note: This requires the test class to be structured as a signaling JUnit test, currently it is a `main` method application. For `main` method execution via Maven, use: `mvn exec:java -Dexec.mainClass="QuizAutomationTest"`)*

---

## 📂 Test Results
After running the test, check the **`screenshots`** folder in the project directory to see the captured evidence:
*   `1_LandingPage.png`
*   `Question_x_Start.png`
*   `Result_Page.png`
*   `Result_Breakdown.png`
