---
{"dg-publish":true,"dg-path":"Articulos/2018-01-29-working-effectively-with-legacy-code/Working effectively with legacy code (EN).md","dg-permalink":"en/articles/legacy-code","permalink":"/en/articles/legacy-code/","title":"Working effectively with legacy code","tags":["refactoring","tests"],"dg-note-properties":{"title":"Working effectively with legacy code","date":"2018-01-29","categories":["programming"],"tags":["refactoring","tests"],"description":"Notes on Michael Feathers' book: how to change existing software safely and which techniques to use to break dependencies.","lang":"en","translation":"/articulos/legacy-code/"}}
---


I recently finished reading _Working effectively with legacy code,_ by _Michael Feathers_, a classic programming book and, since I liked it a lot, I've decided to share some notes on it, in case anyone gets the itch to read it. It's part of the "Robert C. Martin Series" collection, which has other very interesting books.

![legacycode1.jpg](/img/user/Blog/Articulos/2018-01-29-working-effectively-with-legacy-code/images/legacycode1.jpg)
It's a very practical book, especially if you program with an object-oriented approach, but its title is perhaps a bit unfortunate. Actually, it's a book that talks above all about **Tests and Refactoring**, and how to use both techniques to work with _Legacy Code_, something many programmers try to avoid whenever they can.

The book is organized in three blocks:

1. _The mechanics of change_: in which it presents some general concepts and working tools.
2. _Changing software_: a "recipe catalog" for specific problems
3. _Dependency-breaking techniques_

* * *

## The mechanics of change

The book begins by talking about the main causes that motivate changes in software: adding a feature, fixing a bug, improving the design or optimizing the use of a resource.

From here I keep a reflection the author makes that I find very valuable, which is that whatever the ultimate cause, probably the biggest challenge for the programmer will be **preserving the existing behavior,** something he illustrates with this image

![ExistingBehaviour](/img/user/Blog/Articulos/2018-01-29-working-effectively-with-legacy-code/images/existingbehaviour.png)

On the way we usually make changes, the author criticizes what we already know: many times the risky _"Edit and Pray"_ is used (editing the code and praying that our effort is right), when the most appropriate thing would be to apply _"Cover and Modify"_, that is, first cover the code with tests and only then start modifying it.

Tests serve a double mission here: acting as a safety net and providing quick feedback on our knowledge of the system, which will grow along with them.

In fact, the author's definition of "Legacy Code" is "**legacy code is code without tests**" (and therefore hard to modify), something that, if we stop to think about it, makes all the sense in the world. Having good tests in a project is a sign of its health, but the reality is that many times they don't exist and adding them isn't easy. So how do you start working with code without tests and bring them in?

The book suggests following these steps:

- **1\. Identify change points**: let's first look for where we need to change the code to meet our goals.
- **2\. Find places to create tests**: you have to assess which are the most suitable for testing the changes underway (we can't start by testing everything indiscriminately).
- **3\. Break dependencies**: these are usually the main obstacle to creating tests. To eliminate them, _fake_ / _mock_ objects can be very useful. They'll help us not only to _separate_ the classes we want to test but also to _sense_ through them that the behavior of the object under test is the right one.
- **4\. Write the tests**: if it's a matter of first covering existing code, with non-obvious behavior, we can create _characterization tests_, which simply describe what it currently does given some inputs and will let us detect if we involuntarily change its behavior later on. Another interesting concept for tests is that of the "seam": a place where you can "modify" the behavior of a method without touching its code. For example, if the method receives an object as a parameter and invokes one of its methods, in a test we could pass an instance of that object in which the method has been rewritten, as suits the test.
- **5\. Make changes  and refactor**, supported by automatic refactoring tools.

* * *

## Changing software

This block of the text follows a "recipe" model, proposing advice and refactoring techniques for an extensive list of problems. To name some of the examples:

- How do I add a feature?
- I need to make a change, but I don't know what tests to write
- My application is all API calls
- How do I know I'm not breaking anything?
- ...

## Dependency-breaking techniques

It presents several techniques in detail and with example code, some adapted from the book _Refactoring_, by _Martin Fowler_. Techniques that, once applied, break dependencies and favor the creation of tests.

Some of them are, for example:

- _Extract interface:_ if an existing class is problematic for a test, we can derive an interface from it and selectively take on some of its methods. That way, we can later substitute it with another class that implements that same interface, but that includes the behavior modifications that interest us.
- _Parameterize constructor_: if a dependency is created inside a constructor, a simple solution is to expose that object as a parameter. This same technique can also be generalized to ordinary methods.
- _Subclass and override method_: it's a powerful technique, based on using inheritance inside a test, to override or modify with a subclass the portion of behavior that interests us. Personally I find it a very useful technique and one I didn't know.

—-

In short, I think the book is worth it for the message it conveys: Legacy is not "code that somebody else wrote badly a long time ago", it can be a module that we ourselves have just written without creating associated tests. And it's also valuable for the recipe catalog in the second block, something I'll surely come back to looking for advice in the future.

If you're facing updating an old system, this is without a doubt a very useful book for you.

Regards
