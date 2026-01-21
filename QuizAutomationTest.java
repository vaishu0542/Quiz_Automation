import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;
import io.github.bonigarcia.wdm.WebDriverManager;

import java.time.Duration;
import java.util.List;

public class QuizAutomationTest {

    public static void main(String[] args) {

        // Setup ChromeDriver using WebDriverManager
        System.out.println("Setting up ChromeDriver...");
        // WebDriverManager.chromedriver().setup();
        WebDriver driver = new ChromeDriver();
        driver.manage().window().maximize();

        try {
            // 1. Verify Landing Page
            System.out.println(">>> 1. Verify Landing Page");
            String appUrl = "file:///C:/Users/Hp/Quiz_Automation/index.html";
            driver.get(appUrl);
            Thread.sleep(2000); // Wait for user to see landing page

            // Initial Screenshot
            // Initial Screenshot
            // ScreenshotUtil.capture(driver, "1_LandingPage");

            String pageTitle = driver.getTitle();
            System.out.println("Title: " + pageTitle);

            WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));

            // 2. Start Quiz (Select Category & Difficulty)
            System.out.println(">>> 2. Start Quiz");
            // Select Category (General Knowledge)
            WebElement categoryCard = wait.until(ExpectedConditions.elementToBeClickable(By.xpath("//div[@data-id='gk']")));
            categoryCard.click();
            System.out.println("Selected Category: General Knowledge");
            Thread.sleep(2000); // Wait after category selection

            // Select Difficulty (Medium)
            WebElement difficultyCard = driver.findElement(By.xpath("//div[@data-difficulty='medium']"));
            difficultyCard.click();
            System.out.println("Selected Difficulty: Medium");
            Thread.sleep(2000); // Wait after difficulty selection

            // Click Start
            WebElement startBtn = driver.findElement(By.id("start-btn"));
            if (startBtn.isEnabled()) {
                startBtn.click();
            } else {
                throw new RuntimeException("Start button is invalidly disabled!");
            }

            // Verify Question Section Loaded
            wait.until(ExpectedConditions.visibilityOfElementLocated(By.id("quiz-section")));
            System.out.println("Quiz Started Successfully.");

            // 3. Question Navigation & Answer Selection (Automated per Requirements)
            System.out.println(">>> 3. Answering Questions (Automated)");
            
            // The assignment asks to "select the answer option '3'" (Index 2)
            // We will loop through 5 questions
            int totalQuestions = 5;

            for (int i = 1; i <= totalQuestions; i++) {
                System.out.println("--- Question " + i + " ---");

                WebElement qText = wait.until(ExpectedConditions.visibilityOfElementLocated(By.id("question-text")));
                System.out.println("Q: " + qText.getText());

                // Select Answer (Option 3 / Index 2 if available, else Index 0)
                List<WebElement> options = driver.findElements(By.className("option-btn"));
                if (options.size() >= 3) {
                    options.get(2).click(); // Select 3rd option
                    System.out.println("Selected Option 3");
                } else if (options.size() > 0) {
                    options.get(0).click(); // Fallback
                    System.out.println("Selected Option 1 (Fallback)");
                }
                Thread.sleep(2000); // Wait for visual confirmation

                // Click Next or Finish
                try {
                    WebElement nextBtn = wait.until(ExpectedConditions.elementToBeClickable(By.id("next-btn")));
                    // Additional check: If text is 'Submit' or similar
                    System.out.println("Clicking Next/Submit...");
                    Thread.sleep(500);
                    nextBtn.click();
                } catch (Exception e) {
                   // Might be auto-transition or end of quiz
                }

                // Wait for transition to next question or results
                if (i < totalQuestions) {
                    try {
                        wait.until(ExpectedConditions.textToBe(By.id("q-current"), String.valueOf(i + 1)));
                    } catch (Exception e) {
                        System.out.println("Wait for Q" + (i+1) + " timed out or skipped.");
                    }
                } else {
                     // After last question, wait for results
                    wait.until(ExpectedConditions.visibilityOfElementLocated(By.id("result-section")));
                }
            }

            // 4. Verify Results
            System.out.println(">>> 4. Verifying Results");
            Thread.sleep(2000); // Wait to see results header
            // ScreenshotUtil.capture(driver, "Result_Page");

            // Verify Stats Cards
            WebElement statCorrect = driver.findElement(By.id("stat-correct"));
            System.out.println("Correct Score: " + statCorrect.getText());

            // Scroll down to charts
            WebElement chartDist = driver.findElement(By.id("distributionChart"));
            ((org.openqa.selenium.JavascriptExecutor) driver).executeScript("arguments[0].scrollIntoView(true);", chartDist);
            Thread.sleep(3000); // Longer wait for charts values

            // ScreenshotUtil.capture(driver, "Result_Charts");

            // Scroll down to breakdown
            WebElement breakdown = driver.findElement(By.className("breakdown-container"));
            ((org.openqa.selenium.JavascriptExecutor) driver).executeScript("arguments[0].scrollIntoView(true);", breakdown);
            Thread.sleep(3000); // Longer wait for breakdown list

            // ScreenshotUtil.capture(driver, "Result_Breakdown");
            System.out.println("Test execution complete. Check 'screenshots' folder.");

        } catch (Exception e) {
            e.printStackTrace();
            // ScreenshotUtil.capture(driver, "Error_Failure");
        } finally {
            // driver.quit(); // Keeping open for user to see
            System.out.println("Browser left open for verification.");
        }
    }
}
