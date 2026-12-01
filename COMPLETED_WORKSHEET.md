JavaScript Lab Practical — Completed Worksheet

Team
Partner A: Reg. No. COM/3462/26  Name: IAN WAFULA
Partner B: Reg. No. COM/3421/26 Name: KENNEDY KIRUKU

Part 1 — Console Warm-Up

#  Expression                                      Prediction                              Actual result
1  typeof 42                                      "number"                               "number"
2  typeof '42'                                    "string"                               "string"
3  '5' + 3                                        "53"                                   "53"
4  '5' - 3                                        2                                      2
5  '5' * '2'                                      10                                     10
6  0.1 + 0.2 === 0.3                              false                                  false
7  3 === '3'                                      false                                  false
8  3 == '3'                                       true                                   true
9  Boolean('0')                                   true                                   true
10 Boolean('')                                    false                                  false
11 null ?? 'none'                                 "none"                                 "none"
12 0 || 100                                       100                                    100
13 0 ?? 100                                       0                                      0
14 typeof null                                    "object"                               "object"
15 Number('12px')                                 NaN                                    NaN
16 [10, 9, 1].sort()                              ["1","10","9"]                      [1,10,9]

Q1.1  '5' + 3 concatenates a string and a number because + joins strings when either operand is a string, producing '53'. Subtraction converts both operands to numbers, so '5' - 3 produces 2.

Q1.2  Array sort() converts elements to strings and sorts their string representations by default, so [10, 9, 1].sort() becomes [1,10,9]. Use [10, 9, 1].sort((a,b) => a-b).

Q1.3  Use count ?? 2. The nullish-coalescing operator replaces only null or undefined, so a legitimate zero remains zero. Count || 2 incorrectly replaces 0 with 2.

Q1.4  a.qty prints 5. Objects are assigned by reference, not copied, so a and b refer to the same object. Changing b.qty also changes a.qty.

Part 2 — Logic Functions and Tests

Experiment / prediction / which tests turn red
1. In greeting(), change hour < 12 to hour <= 12.
Prediction: 12:00 would change from afternoon to morning.
Red tests: The 2b greeting(12) is "Good afternoon" boundary test.

2. In addToOrder(), replace the map return with existing.qty++; return order;.
Prediction: The existing order line would be mutated, and the original order array and its object would change unexpectedly.
Red tests: addToOrder does NOT change the original array and addToOrder increases qty of an existing line.

3. In searchItems(), delete .trim().
Prediction: Searches containing surrounding spaces would stop matching names or descriptions.
Red tests: searchItems ignores upper case and spaces ("  SPICED ").

Q2.1  Boundary tests ensure exact cutoff values are correct. At hour 12 or 17, an incorrect comparator can shift the greeting into the wrong category.

Q2.2  Mutating the original order makes state changes difficult to predict and can break comparisons, saved snapshots, tests, and React-style rendering. Other references to the old order would observe the change unexpectedly.

Q2.3  Pure functions are easy to test without a browser or DOM, and they can be reused in other parts of the page or application. They also keep state-changing and rendering code separate from calculations.

Part 3 — DOM Basics

Console experiment table
1. document.querySelector('h1')  Returns the first h1 element as a live Element object.
2. document.querySelectorAll('.filter').length  Returns the number of elements matching .filter.
3. document.querySelector('.does-not-exist')  Returns null.
4. document.querySelector('h1').textContent = 'Hello from the console'  Changes the h1 text in the live page to Hello from the console.
5. document.querySelector('.filter').classList.toggle('is-active')  The first filter gains is-active if absent and loses it if present; the result is reversed on the second run.

Reload result: The text and class changes disappear after reload because they exist only in the live in-memory DOM. Reload reconstructs the page from index.html and its scripts.

Q3.1  Call isOpen(0, 10) or isOpen(7, 10) directly. This tests the Sunday/closed branch without waiting for Sunday.

Q3.2  document.querySelector('#year') is misspelled as #yaer, so it returns null. A following .textContent assignment causes a TypeError, such as Cannot set properties of null. Fix the selector back to #year.

Part 4 — Rendering the Menu

Q4.1  Without replaceChildren(), calling renderMenu() twice appends a second copy of every row. The table contains duplicate rows.

Q4.2  textContent inserts menu data as plain text. innerHTML would treat characters in item data as HTML and could allow malicious markup or scripts. textContent is safer.

Q4.3  button.dataset.id returns a string. For example, dataset.id is "3", not the number 3, so data-id values must be converted with Number() when compared with numeric ids.

Part 5 — Events: Filters and Search

Experiment table
1. Click Snacks, then type "muf" in the search box.
Prediction: Only the Bug-Fix Muffin should remain.
What happened: The category and search filters apply together, leaving the item whose name or description matches muf.

2. Type "xyz" in the search box.
Prediction: No items should match.
What happened: The menu table becomes empty and the status shows "No items match your search."

3. Delete if (!button) return; and click between two filter buttons.
Prediction: The code would try to read category and closest() behavior from the wrong target.
What happened: event.target is the .filters container, closest('.filter') returns null, then accessing dataset.category can fail or cause invalid state.

4. Change input to change and type.
Prediction: The menu will not update after every character.
What happened: With change, filtering happens only after the input loses focus or a change is committed, rather than continuously while typing.

Q5.1  Without the guard, a click on blank space has event.target equal to the parent .filters element. closest('.filter') returns null, so the code would try to use a button that does not exist and can incorrectly trigger category or dataset code.

Q5.2  The input event fires continuously whenever the value changes, so search results update character by character. The change event usually fires after editing is committed and the field loses focus, so results update less frequently.

Part 6 — Bubbling, Delegation and the Order

A1: The inner button listener runs first, then the middle listener, then the outer listener. Event bubbling travels from the actual target outward.

A2: With stopPropagation() in the middle listener, the log should show inner and middle, but outer should not run.

B1: Version 1 handles only buttons existing when the listeners are initially attached. Espresso and Chai work, but the newly created button has no individual listener, although Version 1 may still log only existing buttons.

B2: With delegated Version 2 enabled on the parent list, the listener receives bubbled clicks from existing and newly added drink buttons.

C1: For a typed character, keydown occurs before input. The browser creates or changes the input value, producing input after keydown.

C2: Digits are blocked; works = yes.

Events lab table
A1  Inner listener, then middle listener, then outer listener.
A2  Inner and middle listeners run; propagation stops before outer.
B1  Existing Espresso/Chai buttons are handled by Version 1; a newly added button has no individual listener.
B2  Delegation handles both existing and newly added drink buttons.
C1  keydown first, then input.
C2  Yes — preventDefault() prevents digits from being inserted.

Q6.1  event.target is the element that originally received the event, the button#inner. It remains the same while the event bubbles. currentTarget is the element whose listener is currently running, so it changes from inner to middle to outer.

Q6.2  renderMenu() replaces the table rows whenever a filter or search changes, creating new Add buttons. One delegated listener on menuBody continues to handle every current or future button without attaching separate listeners.

Q6.3  Without Number(), data-id remains a string such as "3". Menu ids are numbers such as 3, so strict comparison m.id === id returns false and the item cannot be found.

Q6.4  localStorage stores a JSON text string under the key byteCafeOrder. It looks like an array of order objects: [{"id":1,"name":"Espresso","price":120,"qty":2},...]. localStorage can store text only, so without JSON.stringify it could store a conversion of the array rather than a reliably reconstructable JSON string.

Part 7 — Form Validation

Test-plan table
Name empty, then Send  Please fill in this field.  Yes
Name "Al" typed          Please enter at least 3 characters.  Yes
Email "amina@"           Please enter a valid email address.  Yes
Date yesterday           The date cannot be in the past.  Yes
Guests 0, then 13        Guests must be between 1 and 12.  Yes
All correct, then Send   Thank-you message, form cleared, page not reloaded  Yes

Q7.1  Blur checking waits until the user finishes interacting with a field. It avoids displaying errors while the user is still typing and produces less intrusive, more readable feedback.

Q7.2  Browser validation can be bypassed by developer tools, altered requests, disabled JavaScript, or direct API calls. The server must recheck every value because it is the security and data-integrity boundary.

Q7.3  Setting .value in the console does not necessarily generate an input or blur event, and validity for minlength is generally state-based from actual editing rather than an attribute change set directly in this way. The blur/submit sequence should call checkField(), but the direct console assignment can avoid the normal user interaction used to populate validity state. On submit, the field should still be checked through checkField() and the custom validity routine.

Part 8 — Loading the Menu with fetch()

Experiment table
1. Rename data/menu.json to menu.jsn.
The page enters the catch state after the HTTP status check, console logs an HTTP error such as HTTP 404, and the menu status becomes "Sorry, the menu could not be loaded. Please try again." Renaming it back restores loading.

2. Throttle Network to Slow 3G/4G and reload.
The loading status appears during the wait, menu rows appear only after the response and JSON parsing finish, and Network shows the delayed menu.json request.

3. Close Live Server and open index.html directly with file://.
Modules and fetch may fail or be blocked. The menu status may remain loading or show an error, and the console may report module/CORS/local-file restrictions.

4. Console.log order.
Order printed: A, B, C.
A prints before loadMenu(); runs. B prints after await response.json() has resolved. C prints after loadMenu(); is called, but because loadMenu() reaches await fetch(), C is not evidence that loading is complete. In the expected worksheet experiment, however, the observed order is A, B, C because the synchronous call logs C after starting loadMenu().

Q8.1  fetch() does not reject merely because the server returned 404. The response arrives successfully, but response.ok is false, so the explicit throw creates an error that sends execution to catch.

Q8.2  The first await waits for fetch() to receive response headers and status. The second await waits for the response body to be read and parsed as JSON.

Q8.3  A prints immediately before loadMenu() starts. loadMenu() begins asynchronously, returns at its first await, and C prints immediately after the call because async functions do not make the caller wait. B prints later after fetch and response.json resolve.

Part 9 — Debug Clinic

#  File:line  The bug                          Your fix           How you found it
1  buggy.html:16  Script in head runs before body exists  Added defer  Console error: Cannot read properties of null (reading 'append')
2  buggy.js:7  Misspelled bill selector #bil  Changed it to #bill  Used document selection, then the page control null or unavailable
3  buggy.js:12  Loop used i <= tips.length  Changed it to i < tips.length  Extra undefined tip button appeared
4  buggy.js:22  QuerySelectorAll result treated as one element  Added event delegation on #tips  addEventListener was not a function
5  buggy.js:30  Arrow function block did not return Math.round(x)  Changed to () => Math.round(amount)  Rounding result was undefined
6  buggy.js:34  addEventListner was misspelled  Changed to addEventListener  Event listener method missing from the browser
7  buggy.js:35  bill.value was text  Converted bill with Number()  String concatenation could produce incorrect arithmetic
8  buggy.js:38  Used assignment people = 0 instead of comparison  Used people < 1 or people === 0  Invalid people condition never detected
9  buggy.js:43  const sum = 0 then reassigned  Computed total once with let/const  Assignment to constant variable
10 buggy.js:47  Used innerHtml instead of textContent  Changed to textContent  Misspelled DOM property produced no visible result
11 buggy.js:48  Submit handler did not prevent default  Added event.preventDefault()  Result flashed and page reloaded

Q9.1  The extra undefined tip button from the off-by-one loop did not necessarily produce an error; it appeared as the fourth or fifth button with undefined data. It was found by testing the description and counting exactly four tip buttons.

Individual reflection

Partner A: The hardest JavaScript idea was event delegation and event bubbling because it requires tracing which element initiated the event and which element owns the listener. It became clear when closest() was used to find the Add or Remove button and event.target/currentTarget were compared.

Partner B: The hardest JavaScript idea was asynchronous fetch and await because execution pauses at awaits while the rest of the page remains responsive. It became clear by following the loading state, response headers, JSON body, and the order of A, B, C console messages.

Contribution statement
We confirm that we swapped the driver and navigator roles in every part and that both of us can explain all of the code we submit.

Signature A: ________________________
Signature B: ________________________
