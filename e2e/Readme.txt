### todo
- check how to sniff the browser console and catch a specific string.
- how to check the network traffic and verify if a call is made.
- check Cookies and LocalStorage values


### Details:
1. The files that contains tests needs to end with : "test.ts" or "specs.ts". Its almost the same, but standard is 
"specs.ts".
2. All actions : https://playwright.dev/docs/api/class-locator
3. 


### Commands

# Headless:
npx playwright test

# Not Headless, Browser visible:
npx playwright test --headed

# Show Playright Console while executing:
npx playwright test --ui

# Select another browser:
npx playwright test --project firefox --headed

# Run just a specific test by giving its name and the linu number, also to run only in webkit:
npx playwright test example.spec.ts:11 --project webkit

# Run a specific test in a specific folder and file name:
npx playwright test tests/todo-page --project webkit
npx playwright test tests/test_001 --project webkit

# Run a specific test by giving the exact test name:
npx playwright test example.spec.ts -g "get started link" --project chromium

# Run all test but ignored a specific test title:
npx playwright test example.spec.ts
 --grep-invert "get started link" --project chromium  

# To run just the last test in a .spec.ts file, that previous failled, add this :
--last-failed
npx playwright test tests/test_001 --project webkit --last-failed

# Show test report:
npx playwright show-report 

# Start the click and record option:
npx playwright codegen demo.playwright.dev/todomvc




### HowTo

# Do a breakpoint where you and also execute other commands. The solution is to use 2 terminals one to
start the test and another for the extra commands.

test_003_list_of_elements.spec
Add as header: import { debugRepl } from '../helpers/debugRepl';
Add a breakpoint : await debugRepl({ page, expect });
In terminal execute your test : npx playwright test tests/test_003 --project chromium --headed
Wait for this in T1: ⏸  Test paused. 
In another terminal run:  nc localhost 5001
here you can execute commands that will imediatly have an impact on your Debug Browser.

# Another solution is to check a value of an await by logging its value in console.
const alertText = await page.getByRole('alert').textContent();
console.log('Alert text:', alertText);
Add a breakpoint after/
Run with Debug.
When test will stop at breakpoint wheck in console for your printed log.

# Add a console log:
console.log('header of a custom console log:');
console.log('Number of completed items:', await todoItems.count());


### Usefull
1. Assertion will wait ( 5 sec default, until timeout)
2. Generic assertion do not wait and they should be used to check value of variables.


### Usefull webpages to play with automation

https://www.w3schools.com/playwright/practice/todo.html
https://demo.playwright.dev/todomvc/#/
https://www.w3schools.com/playwright/practice/index.html (login student, w3schools)