/**
 * Technical Interview Questions — Object-Oriented Programming (30) & Data Structures and Algorithms (30) = 60 Questions
 * Each subject: 20 Direct Technical + 10 Use-Case-Based Technical Questions
 */

const makeDirect = (
  questionId,
  category,
  topic,
  difficulty,
  title,
  question,
  sampleAnswer,
  realWorldExample,
  importantPoints,
  technicalConcepts
) => ({
  questionId,
  section: 'Technical Interview Questions',
  category,
  topic,
  questionType: 'direct',
  difficulty,
  title,
  question,
  sampleAnswer,
  realWorldExample,
  importantPoints,
  technicalConcepts
});

const makeTechUseCase = (
  questionId,
  category,
  topic,
  difficulty,
  title,
  scenario,
  problemStatement,
  question,
  interviewerExpects,
  suggestedApproach,
  sampleAnswer,
  realWorldExample,
  importantPoints,
  technicalConcepts
) => ({
  questionId,
  section: 'Technical Interview Questions',
  category,
  topic,
  questionType: 'use_case',
  difficulty,
  title,
  question,
  scenario,
  problemStatement,
  interviewerExpects,
  suggestedApproach,
  sampleAnswer,
  realWorldExample,
  importantPoints,
  technicalConcepts
});

module.exports = [
  // =========================================================================
  // SUBJECT 5: OBJECT-ORIENTED PROGRAMMING — DIRECT (20) + USE CASE (10)
  // =========================================================================
  makeDirect(
    'TECH-OOP-001',
    'Object-Oriented Programming',
    'Core Pillars',
    'Easy',
    'Encapsulation vs Abstraction',
    'How do Encapsulation and Abstraction differ in OOP, and can you give a distinct real-world example of each?',
    'Encapsulation means wrapping data and the methods that work on it inside one class, while keeping the data hidden using private access. This protects the data from invalid changes, like stopping someone from setting a bank balance to a negative number. Abstraction means hiding complex internal details and showing only the simple actions a user needs. For example, you call a pay method without worrying about how the bank talks to the server behind the scenes. In short, encapsulation protects data, and abstraction simplifies how you use an object.',
    'An ATM machine abstracts cash withdrawal into simple buttons like enter PIN and withdraw, while encapsulating the bank account balance so users cannot change it directly.',
    [
      'Encapsulation is about hiding and protecting data inside a class.',
      'Abstraction is about hiding complex logic and showing only essential features.',
      'Use private fields with validated methods for encapsulation, and interfaces or abstract classes for abstraction.'
    ],
    ['Encapsulation', 'Abstraction', 'Access Control']
  ),
  makeDirect(
    'TECH-OOP-002',
    'Object-Oriented Programming',
    'Polymorphism',
    'Easy',
    'Compile-Time vs Runtime Polymorphism',
    'Differentiate Compile-Time Polymorphism (Method Overloading) and Runtime Polymorphism (Method Overriding).',
    'Polymorphism means the same method name can behave in different ways. Compile-time polymorphism, also called method overloading, happens when a class has multiple methods with the same name but different parameter counts or types. The compiler decides which one to run while compiling the code. Runtime polymorphism, also called method overriding, happens when a child class gives its own version of a parent class method. The program decides which version to run based on the actual object created while the program is running.',
    'In a shopping app checkout, you can call a single pay method on a payment object, and at runtime it executes the right logic for UPI, credit card, or net banking.',
    [
      'Method overloading needs different parameters; changing only the return type is not enough.',
      'Static, private, and final methods cannot be overridden for runtime polymorphism.',
      'Constructors can be overloaded, but they cannot be overridden.'
    ],
    ['Method Overloading', 'Method Overriding', 'Dynamic Dispatch']
  ),
  makeDirect(
    'TECH-OOP-003',
    'Object-Oriented Programming',
    'Class Relationships',
    'Easy',
    'Composition vs Aggregation vs Association vs Inheritance',
    'Compare Association, Aggregation, Composition ("has-a") and Inheritance ("is-a") with clear lifetime rules.',
    'Inheritance represents an is-a relationship, where a child class is a special type of a parent class, like a Car being a Vehicle. Association is a general uses-a link between two independent objects, such as a Doctor treating a Patient. Aggregation is a weak has-a relationship where the part can live on its own even if the container is deleted, like a college department having professors. Composition is a strong owns-a relationship where the part cannot exist without the parent, like an invoice owning its line items.',
    'In a shopping app, an Order owns its OrderItems using composition, refers to catalog Products using aggregation, and a DigitalProduct uses inheritance from Product.',
    [
      'Prefer composition over inheritance when you just want to reuse behavior without rigid parent-child trees.',
      'Check object lifetimes to tell aggregation (independent) apart from composition (dependent).',
      'Deep inheritance chains make code harder to change safely.'
    ],
    ['Composition vs Inheritance', 'Aggregation', 'Association']
  ),
  makeDirect(
    'TECH-OOP-004',
    'Object-Oriented Programming',
    'SOLID — S & O',
    'Medium',
    'Single Responsibility Principle (SRP) & Open/Closed Principle (OCP)',
    'Explain SRP and OCP from SOLID principles with practical coding examples.',
    'The Single Responsibility Principle, or SRP, says a class should have only one clear job and one reason to change. For example, you should not mix database queries, tax math, and email sending inside one huge OrderManager class. The Open/Closed Principle, or OCP, says code should be open for extension but closed for modification. That means when you add a new discount or notification type like WhatsApp, you add a new class instead of editing long if-else chains inside existing tested code.',
    'In a shopping app, adding a new UPI payment option simply adds a new class that implements a Payment interface without changing existing card payment code.',
    [
      'SRP groups closely related tasks around one job; it does not mean every class must have only one method.',
      'OCP keeps already tested code safe from new bugs.',
      'Using interfaces is the easiest way to follow OCP.'
    ],
    ['SOLID Principles', 'SRP', 'Open/Closed Principle']
  ),
  makeDirect(
    'TECH-OOP-005',
    'Object-Oriented Programming',
    'SOLID — L, I & D',
    'Hard',
    'Liskov Substitution (LSP), Interface Segregation (ISP) & Dependency Inversion (DIP)',
    'Explain LSP, ISP, and DIP with common violations seen in student OOP code.',
    'Liskov Substitution, or LSP, means a child class should work anywhere its parent class is expected without breaking the program. A common mistake is making a ReadOnlyFile extend File and throw an error when write is called. Interface Segregation, or ISP, says you should split one big interface into smaller focused ones so classes do not have to implement unused methods. Dependency Inversion, or DIP, says high-level business logic should depend on interfaces instead of concrete database classes, making code easy to test and swap.',
    'A college portal service depends on a StudentRepository interface rather than directly creating a MySQL connection, so tests can pass a fake in-memory repository.',
    [
      'If a subclass throws unsupported errors or needs type checks, it breaks LSP.',
      'ISP prevents classes from having empty dummy methods.',
      'Passing dependencies through the constructor is the cleanest way to follow DIP.'
    ],
    ['LSP', 'Interface Segregation', 'Dependency Inversion']
  ),
  makeDirect(
    'TECH-OOP-006',
    'Object-Oriented Programming',
    'Cohesion & Coupling',
    'Easy',
    'High Cohesion and Low Coupling',
    'Why do software architects aim for "High Cohesion, Low Coupling", and how do you tell them apart?',
    'Cohesion measures how closely the methods and data inside a single class belong together. High cohesion means a class focuses on one clear task, like an AuthService that only handles login and tokens. Coupling measures how strongly one class depends on the inner details of another class. Low coupling means classes talk through simple interfaces instead of digging into another class internally. Together, high cohesion and low coupling make code much easier to read, test, and update.',
    'In a college web app, keeping routes, controllers, services, and database models separate gives each layer high cohesion and low coupling.',
    [
      'Tight coupling means one small edit can break many unrelated files.',
      'Low cohesion creates giant do-everything classes that are hard to maintain.',
      'Communicate through clean interfaces to keep coupling low.'
    ],
    ['High Cohesion', 'Low Coupling', 'Modular Design']
  ),
  makeDirect(
    'TECH-OOP-007',
    'Object-Oriented Programming',
    'Creational Patterns',
    'Easy',
    'Factory Pattern vs Builder Pattern vs Singleton Pattern',
    'When should you choose the Factory, Builder, or Singleton design patterns in OOP?',
    'These three creational patterns help you create objects in clean ways. Singleton makes sure a class has only one shared instance across the app, like a logger or config loader, though we should use it carefully because global state makes testing harder. Factory hides object creation behind a helper method that returns a common interface based on input, like creating an SMS or Email notifier. Builder creates complex objects step by step using named methods, which avoids confusing constructors with too many parameters.',
    'Building a student resume object with optional links like GitHub and LinkedIn is much cleaner with a Builder, while picking UPI or card checkout suits a Factory.',
    [
      'Use Builder when a constructor has more than about 4 parameters or many optional fields.',
      'Use Singleton sparingly because global instances can make unit tests interfere with each other.',
      'Factory keeps object creation logic in one single place.'
    ],
    ['Factory Pattern', 'Builder Pattern', 'Singleton Pattern']
  ),
  makeDirect(
    'TECH-OOP-008',
    'Object-Oriented Programming',
    'Behavioral Patterns',
    'Medium',
    'Strategy Pattern & Observer Pattern',
    'Explain the Strategy and Observer patterns with real placement-portal use cases.',
    'Strategy Pattern lets you swap different algorithms cleanly behind a shared interface. For example, a checkout class can use a PricingStrategy interface to switch between regular price and student discount without ugly if-else blocks. Observer Pattern sets up a one-to-many notification system where a subject automatically updates all its subscribers whenever something changes. In a placement portal, when a new drive is posted, email, mobile push, and dashboard listeners all get notified automatically.',
    'A shopping app uses Strategy to switch between festival and coupon discounts, and Observer to alert subscribed students whenever a product comes back in stock.',
    [
      'Strategy replaces long if-else or switch blocks for picking algorithms.',
      'Always unsubscribe Observer listeners when they are no longer needed to prevent memory leaks.',
      'Run slow observer tasks like sending emails in the background.'
    ],
    ['Strategy Pattern', 'Observer Pattern', 'Design Patterns']
  ),
  makeDirect(
    'TECH-OOP-009',
    'Object-Oriented Programming',
    'Structural Patterns',
    'Medium',
    'Adapter vs Decorator vs Proxy Design Patterns',
    'Distinguish Adapter, Decorator, and Proxy structural patterns—all wrap another object, so how do their intents differ?',
    'All three patterns wrap another object, but each has a different goal. Adapter converts one interface into another so two incompatible classes can work together, like making an old XML service work with code that expects JSON. Decorator keeps the same interface and adds extra features on top, like adding compression or encryption around a file stream. Proxy also keeps the same interface, but it sits in front of the real object to control access, add caching, or delay loading until needed.',
    'A college portal uses an Adapter for a third-party SMS provider, a Decorator to layer logging over a notifier, and a Proxy to check admin rights before loading reports.',
    [
      'Adapter changes the interface; Decorator adds extra behavior; Proxy controls access.',
      'Decorator lets you mix features without creating dozens of subclasses.',
      'Keep wrapped interfaces small so wrappers stay easy to write.'
    ],
    ['Adapter Pattern', 'Decorator Pattern', 'Proxy Pattern']
  ),
  makeDirect(
    'TECH-OOP-010',
    'Object-Oriented Programming',
    'Constructors & Destruction',
    'Easy',
    'Constructor Chaining & Initialization Safety',
    'What is Constructor Chaining (`this(...)` / `super(...)`), and why can’t constructors be inherited or `static`?',
    'Constructor chaining means calling one constructor from another inside the same class using this, or calling the parent class constructor using super. This lets you keep all common setup and validation in one place instead of copying the same lines everywhere. Constructors cannot be inherited because each child class has its own type and extra fields that need setup. They also cannot be static because a static method belongs to the class itself, whereas a constructor initializes a brand-new object instance.',
    'A student class can have one main constructor that checks USN and email, while a shorter constructor chains to it with a default branch or role.',
    [
      'The call to this(...) or super(...) must be the very first line in a Java constructor.',
      'Avoid calling overridden methods inside constructors because child fields are not ready yet.',
      'Private constructors are useful when creating objects only through a Factory or Builder.'
    ],
    ['Constructor Chaining', 'Initialization Order', 'Inheritance']
  ),
  makeDirect(
    'TECH-OOP-011',
    'Object-Oriented Programming',
    'Access Specifiers',
    'Easy',
    'public, protected, package-default, and private Visibility',
    'Compare `public`, `protected`, package-private (default), and `private` visibility rules in OOP languages.',
    'Access modifiers control who can see and use a class field or method. Private allows access only inside the same class, which protects sensitive state. Package-private, which is the default in Java when you write no modifier, allows access to classes in the same package. Protected allows access to subclasses as well as classes in the same package in Java. Public allows access from anywhere in the application.',
    'In a library management app, the book copy count is kept private so only borrow and return methods can change it, while those methods are public for the app to call.',
    [
      'Start with private by default and open access only when other classes truly need it.',
      'Do not return mutable private lists directly from getters without protecting them.',
      'In C++, class members are private by default while struct members are public.'
    ],
    ['Access Modifiers', 'Encapsulation', 'Information Hiding']
  ),
  makeDirect(
    'TECH-OOP-012',
    'Object-Oriented Programming',
    'Domain Modeling',
    'Easy',
    'DTO / Anemic Model vs Rich Domain Model',
    'How does a plain DTO differ from a Rich Domain Object in OOP?',
    'A DTO, or Data Transfer Object, is a simple object that only carries data between layers or over an API, with no business rules inside. An anemic model treats entity classes as plain bags of getters and setters and puts all logic in outside service files. A rich domain model keeps the data and the rules that protect it together inside the same class. For instance, calling order.cancel checks whether the order is already shipped before changing its status.',
    'In a shopping app, an API sends a simple OrderDTO as JSON, while the internal Order domain class has a cancel method that blocks cancelling delivered orders.',
    [
      'Use simple DTOs for sending and receiving API data.',
      'Keep business rules close to the data they protect inside domain classes.',
      'Prefer clear actions like order.ship() over blindly calling order.setStatus().'
    ],
    ['Rich Domain Model', 'DTO Pattern', 'Invariants']
  ),
  makeDirect(
    'TECH-OOP-013',
    'Object-Oriented Programming',
    'Code Quality Principles',
    'Medium',
    'Tell, Don’t Ask Principle & Law of Demeter',
    'Explain "Tell, Don’t Ask" and the Law of Demeter ("Principle of Least Knowledge").',
    'Tell, Don’t Ask means you should ask an object to perform an action instead of pulling out its data and making decisions outside it. For example, call account.withdraw(100) rather than checking account.getBalance() and setting a new balance yourself. The Law of Demeter says a method should only talk to its immediate helper objects and avoid long chains like student.getDept().getDean().getOffice().notify(). Following both rules keeps changes inside one class instead of spreading dependencies everywhere.',
    'During a UPI transfer, the payment service simply tells the wallet to debit an amount, instead of digging through user, profile, and wallet getters.',
    [
      'Long getter chains break easily whenever an intermediate class changes.',
      'Tell objects what to do so validation logic stays inside the object itself.',
      'Expose clear action methods instead of raw internal fields.'
    ],
    ['Tell Dont Ask', 'Law of Demeter', 'Decoupling']
  ),
  makeDirect(
    'TECH-OOP-014',
    'Object-Oriented Programming',
    'Polymorphism Design',
    'Medium',
    'Why `instanceof` Cascades Signal Missing Polymorphism',
    'Why are repeated `if (obj instanceof VideoLesson) ... else if (obj instanceof QuizLesson)` blocks considered an OOP design smell?',
    'Repeating instanceof checks or type-based if-else blocks across many files breaks the Open/Closed Principle. Whenever you add a new type, you have to hunt down and edit every single chain, and it is easy to miss one. Instead, you should put the behavior behind a shared interface method like lesson.render() or lesson.evaluate(). That way each class handles its own behavior in one clean file, and adding a new lesson type takes no changes to existing loops.',
    'In a college learning app, calling lesson.display() on a list of VideoLesson, PdfLesson, and QuizLesson objects is much cleaner than checking the type on every screen.',
    [
      'Check the type string only once inside a Factory when creating the object, then use polymorphism everywhere else.',
      'Repeated type-checking chains are a strong sign that a method belongs on a shared interface.',
      'Each subclass stays easier to test when its behavior lives in its own class.'
    ],
    ['Polymorphism Refactoring', 'OCP', 'Code Smells']
  ),
  makeDirect(
    'TECH-OOP-015',
    'Object-Oriented Programming',
    'Dependency Inversion',
    'Medium',
    'Dependency Injection (Constructor vs Field vs Setter)',
    'What is Dependency Injection (DI), and why is Constructor Injection preferred over Field Injection?',
    'Dependency Injection means passing the helper objects a class needs from the outside, instead of letting the class create them itself with new. With constructor injection, required dependencies are passed right when the object is built. This ensures the object is never missing a needed dependency, allows fields to stay final, and makes unit testing easy because tests can pass a fake repository directly without needing a framework. Field injection hides dependencies and makes testing harder.',
    'A StudentService takes a StudentRepository in its constructor, so production passes the real database repository while unit tests pass a simple fake list.',
    [
      'If a constructor gets too many parameters, it signals the class is doing too much.',
      'Field injection needs reflection or a framework container just to run simple unit tests.',
      'Keep setter injection only for optional settings that may change later.'
    ],
    ['Dependency Injection', 'Constructor Injection', 'Testability']
  ),
  makeDirect(
    'TECH-OOP-016',
    'Object-Oriented Programming',
    'Domain Modeling',
    'Easy',
    'Entity vs Value Object in OOP',
    'How do Entities and Value Objects differ in Object-Oriented systems?',
    'An entity is an object that has a unique, lasting identity such as a student USN or user ID. Even if a student updates their phone number or marks, it is still the exact same student because the ID stays the same. A value object has no separate ID and is defined purely by its data values, like Money of 500 rupees or a date range. Two value objects with the exact same fields are treated as equal, and they should always be immutable so their values never change unexpectedly.',
    'In a college fee app, a Student is an entity identified by USN, while a fee payment amount of 500 INR is an immutable Money value object.',
    [
      'Always make value objects immutable so they cannot be accidentally modified.',
      'Validate format and range inside value object constructors so invalid values cannot be created.',
      'Compare entities by their unique ID, not by changeable fields like name.'
    ],
    ['Entity vs Value Object', 'DDD', 'Immutability']
  ),
  makeDirect(
    'TECH-OOP-017',
    'Object-Oriented Programming',
    'Concurrency & State',
    'Easy',
    'Immutability & Thread Safety in OOP',
    'Why are immutable objects automatically thread-safe across multi-threaded OOP applications?',
    'An immutable object is one whose data can never be changed after it is created. When multiple threads read an immutable object at the same time, no thread can modify it while another thread is reading it. Because nothing changes, there are no race conditions, no half-updated values, and no need for slow locks. If you need a slightly different value, a method simply creates and returns a brand-new object while leaving the original untouched.',
    'In Java, String and LocalDate are immutable, so multiple users viewing the same exam deadline or course title at once can share those objects safely without locks.',
    [
      'For true immutability, make fields final, remove setters, and copy any mutable lists coming in or out.',
      'Immutable objects make very safe keys for hash maps and caches.',
      'Use records or builders to create immutable objects cleanly.'
    ],
    ['Immutability', 'Thread Safety', 'Concurrency']
  ),
  makeDirect(
    'TECH-OOP-018',
    'Object-Oriented Programming',
    'Architectural Principles',
    'Medium',
    'Inversion of Control (IoC) vs Dependency Injection',
    'What is Inversion of Control (IoC), and how does it relate to Dependency Injection?',
    'Inversion of Control, or IoC, is a broad principle where a framework takes charge of running the program and calls your code when needed. Instead of your main function driving every step, you register handlers and the framework invokes them at the right time. This is often summed up as do not call us, we will call you. Dependency Injection is one specific way to apply IoC, where the outside framework creates and passes the objects your class needs.',
    'In an Express web app or JUnit test runner, the framework controls the request or test flow and automatically calls your route handlers or test methods.',
    [
      'IoC is the bigger idea covering callbacks, events, and frameworks.',
      'Dependency Injection is a specific pattern focused on wiring dependencies from outside.',
      'Even without a heavy framework, you can pass dependencies manually to get the benefits of DI.'
    ],
    ['Inversion of Control', 'Hollywood Principle', 'Dependency Injection']
  ),
  makeDirect(
    'TECH-OOP-019',
    'Object-Oriented Programming',
    'Dispatch Mechanics',
    'Easy',
    'Method Hiding vs Overriding & Dynamic Binding',
    'Why do instance fields and `static` methods resolve using the reference type while normal instance methods dispatch dynamically on the object type?',
    'Normal instance methods use dynamic binding, meaning at runtime the program looks at the actual object in memory and calls the child class overridden method. However, fields and static methods do not take part in runtime overriding. The compiler links them statically at compile time using only the declared reference type of the variable. So if a child class defines a field or static method with the same name as the parent, it hides the parent version rather than overriding it.',
    'If a parent variable Student s holds a ScholarshipStudent object, calling s.getFee() runs the child method, while reading s.feeLabel reads the parent variable.',
    [
      'Avoid giving a child class a field with the same name as a parent field.',
      'Use the Override annotation so the compiler catches accidental typos or static hiding.',
      'Keep class fields private and expose behavior through methods.'
    ],
    ['Dynamic Binding', 'Field Hiding', 'Method Hiding']
  ),
  makeDirect(
    'TECH-OOP-020',
    'Object-Oriented Programming',
    'Workflow Design Patterns',
    'Medium',
    'Template Method vs Strategy Pattern',
    'Compare the Template Method pattern (inheritance-based) vs the Strategy pattern (composition-based).',
    'Template Method uses inheritance to define the fixed steps of a workflow inside an abstract parent class, while leaving a few specific steps open for child classes to fill in. Strategy uses composition instead, putting the changing step inside an interface that you pass into the class at runtime. Because Strategy does not need a new subclass for every variation, it is much more flexible when you need to mix behaviors or switch them dynamically.',
    'In a college grading app, Template Method fixes the order load marks, calculate grade, and print sheet, while Strategy swaps percentage or CGPA grading dynamically.',
    [
      'Strategy with composition handles multiple changing rules better than inheritance.',
      'Mark the main workflow method final in Template Method so subclasses cannot break the step order.',
      'Keep hook methods small and clearly named.'
    ],
    ['Template Method', 'Strategy Pattern', 'Composition']
  ),

  // OBJECT-ORIENTED PROGRAMMING — USE-CASE BASED (10)
  makeTechUseCase(
    'TECH-OOP-021',
    'Object-Oriented Programming',
    'Refactoring Inheritance Bloat',
    'Medium',
    'Escaping Subclass Explosion in a Campus Notification System Using Composition',
    'A campus app has EmailNotifier, SmsNotifier, UrgentEmailNotifier, UrgentSmsNotifier, and LoggedUrgentEmailSmsNotifier built with inheritance. Adding WhatsApp now creates even more subclasses.',
    'Redesign the notification system using composition so channels and extra features combine cleanly without creating dozens of subclasses.',
    'Adding Logging, Retry, and WhatsApp features via inheritance is causing exponential class explosion. How do you refactor this using OOP patterns?',
    'Replaces inheritance with Decorator and Composite patterns around a simple Notifier interface.',
    [
      'Explain why inheritance fails here: combining channels with features multiplies the number of subclasses.',
      'Create a simple Notifier interface with one send method.',
      'Build one small class for each channel like EmailNotifier, SmsNotifier, and WhatsAppNotifier, plus a CompositeNotifier to send to several channels at once.',
      'Add extra features like Retry and Logging as Decorator classes that wrap any Notifier in any order.'
    ],
    'Mixing channels with extra features like logging and retry inside inheritance causes a subclass explosion every time you add a new channel. The clean fix is to use composition with Decorator and Composite patterns. We create one simple Notifier interface, make small channel classes for email, SMS, and WhatsApp, and use a CompositeNotifier to send to multiple channels together. Then logging and retry become simple wrapper decorators that work around any notifier with zero extra subclasses.',
    'A college placement alert system can wrap an EmailNotifier inside a LoggingDecorator and RetryDecorator so failed drive notices retry automatically and get logged.',
    [
      'Class names with many adjectives like AsyncLoggedRetryEmailer usually mean you need decorators.',
      'Keep the Notifier interface small so wrappers are short and easy to write.',
      'Composite lets the caller treat one channel or five channels the exact same way.'
    ],
    ['Composition over Inheritance', 'Decorator Pattern', 'Composite Pattern']
  ),
  makeTechUseCase(
    'TECH-OOP-022',
    'Object-Oriented Programming',
    'Fixing LSP Violation',
    'Medium',
    'Resolving Runtime Crashes From `GuestUser extends Student` Throwing `UnsupportedOperationException`',
    'In a placement portal, GuestUser extends Student and overrides submitExam to throw an error. Loops that grade a list of Student objects crash whenever a guest appears.',
    'Fix the broken class hierarchy using Liskov Substitution and Interface Segregation.',
    'A subclass throws `UnsupportedOperationException` on inherited parent methods, forcing callers to add fragile `instanceof` checks everywhere. How do you fix this?',
    'Spots the LSP and ISP violation and splits shared user behavior from exam-taking capability.',
    [
      'Point out the LSP violation: a child class must safely replace its parent without throwing surprise errors.',
      'Stop making a limited GuestUser inherit from a full-permission Student class.',
      'Create a shared PortalUser base for common browsing features, and an ExamTaker interface only for enrolled students.',
      'Make grading and exam submission methods accept ExamTaker objects so guests are blocked at compile time.'
    ],
    'Throwing an unsupported error inside an overridden method breaks the Liskov Substitution Principle, because code expecting a Student assumes every Student can submit an exam. Instead of making GuestUser extend Student, I move shared features like viewing notices into a PortalUser base class and create a separate ExamTaker interface for real students. That way exam code only accepts ExamTaker objects, and the compiler stops invalid guest submissions without needing instanceof checks.',
    'In a library app, separating Readable and Writable interfaces stops a read-only catalog record from inheriting and crashing on an update method.',
    [
      'Overriding a parent method just to throw an error is a clear sign of broken inheritance.',
      'Always check if every child class can truly do everything the parent promises.',
      'Split big parent interfaces into smaller focused ones using ISP.'
    ],
    ['Liskov Substitution Principle', 'Interface Segregation', 'Type Safety']
  ),
  makeTechUseCase(
    'TECH-OOP-023',
    'Object-Oriented Programming',
    'Breaking God Class With SRP',
    'Easy',
    'Decomposing a 1,500-Line `PlacementService` "God Class" Without Breaking Callers',
    'One huge PlacementService class handles CSV parsing, database saving, score calculation, PDF export, and sending emails. It is hard to test and causes constant team merge conflicts.',
    'Split the giant class into focused classes while keeping existing callers working smoothly.',
    'How do you systematically refactor a 1,500-line God Class doing parsing, DB queries, scoring, PDF generation, and emails all together without breaking existing callers?',
    'Uses SRP, Dependency Injection, pure testable scoring logic, and a thin Facade wrapper for backwards compatibility.',
    [
      'Write basic tests around the existing methods first so you catch any accidental behavior changes.',
      'Split each job into its own focused class: CsvParser, ExamScorer, ResultRepository, PdfExporter, and EmailNotifier.',
      'Keep score calculation pure with no database or email imports so unit tests run very fast.',
      'Keep the old PlacementService methods as a thin Facade that delegates work to the new classes until all callers migrate.'
    ],
    'A God Class mixes business math with database and email work, which makes even simple unit tests slow and painful. First, I would add safety tests around the current behavior. Next, I would break the file into single-purpose classes following SRP, keeping ExamScorer pure with zero database or email code. Finally, I would wire those classes together using constructor injection and keep PlacementService as a thin Facade so existing callers continue working with zero breakage.',
    'A college exam cell app splits its giant result script into separate CSV reader, marks calculator, DB saver, and email sender modules so teachers can test grading rules safely.',
    [
      'Separate pure calculation logic from database and network code first.',
      'A thin Facade lets you refactor safely without rewriting every caller at once.',
      'Always add tests before reorganizing a large legacy class.'
    ],
    ['Single Responsibility', 'Facade Pattern', 'God Class Refactoring']
  ),
  makeTechUseCase(
    'TECH-OOP-024',
    'Object-Oriented Programming',
    'Open/Closed Pricing Rules',
    'Medium',
    'Replacing a 120-Line Nested `if/else` Discount Ladder With Extensible Rule Objects',
    'A billing calculator has a huge nested if-else block for early-bird, referral, alumni, and festive coupons. Adding a new offer often breaks older discounts.',
    'Design an Open/Closed discount system where every coupon rule lives in its own isolated class.',
    'How do you refactor a fragile 100-line `if/else` promo discount method using OOP so new promotions don’t risk breaking old ones?',
    'Replaces the long if-else ladder with a DiscountRule interface and a list of independent rule classes.',
    [
      'Create a DiscountRule interface with two methods: matches(cart) and calculateDiscount(cart).',
      'Put each coupon rule in its own small class like EarlyBirdRule and ReferralRule with its own unit tests.',
      'Pass a list of DiscountRule objects into PricingEngine through the constructor.',
      'Handle combining rules clearly in one place, like picking the single best discount or stacking in priority order.'
    ],
    'A giant nested if-else discount block breaks the Open/Closed Principle because every new sale forces you to edit fragile existing code. By creating a DiscountRule interface with matches and calculateDiscount methods, each offer becomes its own small, easy-to-test class. PricingEngine simply loops through a list of injected rules and applies the agreed stacking rule. Adding a new festive coupon means creating one new file without touching old tested offers.',
    'A shopping app evaluates coupons like Student10 and Diwali20 as separate rule objects so marketing can add a new promo without risking bugs in older ones.',
    [
      'Be clear about whether rules stack together or if only the highest discount wins.',
      'Small isolated rule classes make edge-case unit testing very easy.',
      'This is a practical everyday use of the Strategy pattern and OCP.'
    ],
    ['Strategy Pattern', 'Open/Closed Principle', 'Rule Pipeline']
  ),
  makeTechUseCase(
    'TECH-OOP-025',
    'Object-Oriented Programming',
    'State Pattern Workflows',
    'Medium',
    'Eliminating Illegal Status Combinations in Placement Applications Using State Pattern',
    'An interview tracker stores four separate booleans: isApplied, isShortlisted, isRejected, and isOffered. Due to bugs, a student can end up marked both rejected and offered at the same time.',
    'Use OOP state modeling so only valid status transitions are allowed.',
    'Multiple boolean flags like `isShortlisted`, `isRejected`, `isOffered` are allowing contradictory application states. How do you fix this cleanly with OOP?',
    'Replaces multiple booleans with one status field and the State pattern to guard allowed transitions.',
    [
      'Replace the four boolean flags with a single ApplicationState field so conflicting states become impossible.',
      'Define transition methods like shortlist, offer, and reject on an ApplicationState interface.',
      'Create one class per stage, such as AppliedState, ShortlistedState, and RejectedState, holding its allowed next steps.',
      'Throw a clear error if someone tries an illegal move, like offering a job to a RejectedState application.'
    ],
    'Four separate booleans create 16 possible combinations even though only a few statuses are real, which causes bugs like a student being both rejected and offered. Replacing those flags with a single ApplicationState object makes contradictory states impossible. Using the State Pattern, each status class defines which actions are allowed: ShortlistedState allows moving to offer or reject, while RejectedState rejects an offer call with a clear error.',
    'A food delivery or shopping app tracks an order with a single state from Placed to Paid to Shipped so a cancelled order can never accidentally be marked delivered.',
    [
      'Multiple overlapping booleans for one lifecycle are a common design bug.',
      'The State Pattern keeps transition rules inside each state instead of giant switch blocks.',
      'Record who changed the status and when for easy tracking.'
    ],
    ['State Pattern', 'Finite State Machine', 'Domain Invariants']
  ),
  makeTechUseCase(
    'TECH-OOP-026',
    'Object-Oriented Programming',
    'Memory Leak via Event Listeners',
    'Medium',
    'Fixing Memory Leaks Caused by Forgotten Unsubscriptions in Observer Pattern UI Components',
    'A web or desktop dashboard subscribes popup modals to a global NotificationCenter when they open. Closing a modal never unsubscribes it, so old modals stay trapped in memory forever.',
    'Stop the global event subject from keeping closed subscriber objects alive in memory.',
    'Why does the classic Observer pattern frequently cause memory leaks in UI and event-driven apps, and how do you prevent them cleanly?',
    'Explains the Lapsed Listener problem and fixes it with explicit unsubscribe cleanup or weak references.',
    [
      'Explain the problem: the long-lived NotificationCenter holds a strong reference to every closed modal, preventing garbage collection.',
      'Return an unsubscribe function or AbortSignal from subscribe and always call it when the modal closes or unmounts.',
      'In languages like Java or C#, use weak references if automatic cleanup is helpful.',
      'Log warnings during development if listener counts keep growing unexpectedly.'
    ],
    'In the Observer pattern, a long-lived event bus holds strong references to all subscribed components. If a popup modal opens, subscribes, and closes without unsubscribing, the event bus keeps it alive in memory forever, blocking garbage collection. To prevent this lapsed listener leak, subscribe should return an unsubscribe handle or take an abort signal that we always call when the modal closes. In Java or C#, weak references can also help avoid holding dead objects.',
    'In a React or JavaScript dashboard, returning a cleanup function that removes event listeners when a dialog closes stops browser memory from growing over time.',
    [
      'Every subscribe or addEventListener call should have a matching unsubscribe or remove call.',
      'Weak references stop leaks automatically, though it is still cleaner to unsubscribe explicitly.',
      'Watch listener count warnings in tests to catch missing cleanups early.'
    ],
    ['Observer Memory Leak', 'Lapsed Listener', 'Lifecycle Cleanup']
  ),
  makeTechUseCase(
    'TECH-OOP-027',
    'Object-Oriented Programming',
    'Integrating Legacy Vendors Safely',
    'Easy',
    'Swapping Third-Party Payment or Code-Runner Vendors Without Rewriting Business Code',
    'A portal calls a third-party vendor SDK directly inside 12 controller files. Switching to a new vendor now forces editing every single one of those files.',
    'Hide external vendor SDK details behind your own interface using an Adapter.',
    'Your controllers depend directly on a third-party vendor SDK, making switching providers risky and slow. How do you decouple external integrations using OOP?',
    'Applies the Adapter pattern and Dependency Inversion with an application-owned interface.',
    [
      'Define your own clean interface, like PaymentGateway with a simple charge method, based on what your app needs.',
      'Write one Adapter class for the vendor that converts your app data into the vendor SDK format and converts errors back.',
      'Inject your interface into controllers instead of importing the vendor SDK directly across the codebase.',
      'When switching providers, add one new Adapter class and use a fake in-memory adapter for fast tests.'
    ],
    'Calling a vendor SDK directly in 12 controllers tightly couples your entire app to one provider. By creating our own simple interface like PaymentGateway and wrapping the vendor inside a single Adapter class, all vendor-specific formats and error codes stay isolated in one file. Controllers only talk to our interface through dependency injection. Switching to another provider later just means writing one new adapter, and tests can use a fake gateway with no network calls.',
    'In a shopping app, swapping from one UPI payment gateway to another only changes a single adapter file without touching the checkout or order controllers.',
    [
      'Do not let third-party SDK types spread into your core business classes.',
      'Adapters make offline testing easy by letting you plug in a fake implementation.',
      'Convert vendor-specific error messages into clear errors your app understands.'
    ],
    ['Adapter Pattern', 'Anti-Corruption Layer', 'Dependency Inversion']
  ),
  makeTechUseCase(
    'TECH-OOP-028',
    'Object-Oriented Programming',
    'Caching / Auth Cross-Cutting Proxy',
    'Medium',
    'Adding Transparent Caching & Access Logging Around Slow Data Loaders Without Polluting Business Classes',
    'A CompanyProfileService fetches large PDFs and company profiles. Now the app needs caching and admin permission checks without cluttering the fetching logic.',
    'Add caching and permission checks in front of the service without editing or subclassing it.',
    'How can you layer caching or permission checks transparently in front of an existing service without modifying its core code or callers?',
    'Uses the Proxy pattern (caching proxy and protection proxy) sharing the same interface.',
    [
      'Create a ProfileLoader interface that CompanyProfileService implements.',
      'Build a CachingProfileProxy that also implements ProfileLoader and wraps the real service.',
      'Inside load, return the cached value if present; otherwise call the real service, save the result in cache, and return it.',
      'Add an AuthCheckProxy in front the same way so callers keep using the exact same ProfileLoader interface.'
    ],
    'By introducing a ProfileLoader interface, we can place a CachingProfileProxy and a ProtectionProxy right in front of the real CompanyProfileService. All proxies implement the same interface, so calling code stays completely unchanged. When load is called, the proxy checks user permissions or looks up the cache first, and calls the real service only on a cache miss. This keeps fetching code clean while adding caching and security separately.',
    'A college document portal puts a caching proxy in front of its slow PDF report loader so repeated admin clicks load instantly from memory after checking access rights.',
    [
      'A Proxy controls access or caching behind the same interface, while a Decorator adds visible extra behavior.',
      'Proxies can also delay loading heavy files until someone actually opens them.',
      'Wire proxies together in your startup config using dependency injection.'
    ],
    ['Proxy Pattern', 'Caching Proxy', 'Cross-Cutting Concerns']
  ),
  makeTechUseCase(
    'TECH-OOP-029',
    'Object-Oriented Programming',
    'Preventing Corrupt Partially Constructed Objects',
    'Easy',
    'Replacing Unsafe 8-Parameter Constructors & Setters in a Resume Export Model',
    'Creating a ResumeDocument needs 12 fields like name, email, phone, and links. Developers keep swapping string arguments by mistake or calling export before setting the email.',
    'Make creating this complex object readable, validated, and safe from missing fields.',
    'How does OOP eliminate error-prone 10-argument constructors and partially constructed setter objects?',
    'Uses the Builder pattern, requiring mandatory fields upfront and validating everything in build().',
    [
      'Explain the problem: long constructors cause accidental argument swaps, while calling 10 setters can leave an object half-built.',
      'Create a Builder that takes required fields like name and email in its constructor.',
      'Provide clear named methods for optional fields like phone, GitHub, and template.',
      'Validate all rules inside build() and return a finished, immutable ResumeDocument.'
    ],
    'A constructor with 10 or 12 string parameters makes it very easy to swap email and phone silently. On the other hand, using an empty constructor plus setters risks using an incomplete object before all required fields are set. The Builder pattern fixes both problems: required fields go into the Builder constructor, optional fields use readable named methods, and build() checks all rules once before returning an immutable ResumeDocument.',
    'When building a student profile or resume PDF, using a Builder lets you set optional fields like GitHub and LinkedIn clearly without mixing up parameter order.',
    [
      'Put mandatory fields inside the Builder constructor so callers cannot forget them.',
      'Run all combined validation checks once inside the build method.',
      'Return an immutable object from build so it stays valid afterward.'
    ],
    ['Builder Pattern', 'Telescoping Constructor', 'Fail-Fast Validation']
  ),
  makeTechUseCase(
    'TECH-OOP-030',
    'Object-Oriented Programming',
    'Flyweight Memory Reduction',
    'Medium',
    'Cutting RAM Usage 10x When Rendering 100,000 Formatted Questions or Map Pins',
    'An exam simulator renders 50,000 question cards, and each card stores its own copy of heavy font styles, icons, and theme data, wasting gigabytes of RAM.',
    'Share duplicate read-only data across thousands of lightweight objects to save memory.',
    'If an application creates tens of thousands of objects that duplicate identical heavy icons, fonts, or metadata, which OOP pattern cuts RAM dramatically?',
    'Applies the Flyweight pattern separating shared immutable intrinsic data from unique per-item extrinsic data.',
    [
      'Separate data into two groups: shared read-only data like the 5 category icons and themes, and unique data like each card ID and text.',
      'Store the 5 shared immutable theme objects once inside a FlyweightFactory cache.',
      'Have each lightweight QuestionCard store only its unique fields plus a reference to the shared theme object.',
      'Memory drops sharply because 50,000 cards share 5 icon objects instead of copying 50,000 of them.'
    ],
    'Copying the same heavy icon and theme data into 50,000 card objects wastes huge amounts of RAM. The Flyweight pattern solves this by splitting data into shared immutable state and unique per-object state. We keep the 5 heavy category themes once inside a factory cache, and every QuestionCard stores only its own ID and question text plus a reference to the right shared theme. This cuts memory usage dramatically.',
    'A maps app showing 10,000 restaurant pins stores the shared pin icon image only once in memory, while each pin object keeps only its own coordinates and name.',
    [
      'Shared Flyweight objects must be immutable, or changing one would affect thousands of cards.',
      'A simple map inside a factory class is enough to cache and reuse Flyweights.',
      'Use Flyweight whenever many similar objects duplicate the same heavy read-only data.'
    ],
    ['Flyweight Pattern', 'Intrinsic vs Extrinsic State', 'Memory Optimization']
  ),

  // =========================================================================
  // SUBJECT 6: DATA STRUCTURES AND ALGORITHMS — DIRECT (20) + USE CASE (10)
  // =========================================================================
  makeDirect(
    'TECH-DSA-001',
    'Data Structures and Algorithms',
    'Asymptotic Complexity',
    'Easy',
    'Big-O vs Omega vs Theta & Amortized O(1)',
    'Explain Big-O, Omega (Ω), Theta (Θ), and why dynamic array insertion (`push_back`/`ArrayList.add`) is amortized O(1) despite occasional O(N) resizing.',
    'Big-O describes the upper limit or worst-case growth of an algorithm as input grows. Omega describes the lower limit or best-case growth, and Theta describes a tight bound where both upper and lower limits match. A dynamic array sometimes takes O(N) time when it fills up and copies elements into a bigger array. Because it doubles its capacity each time, those expensive copies happen rarely enough that the average cost per append across many insertions stays O(1), which we call amortized O(1).',
    'A college student list built with Java ArrayList or Python list doubles in size when full, so adding thousands of student records stays fast overall.',
    [
      'Growing capacity by a fixed amount like +10 turns N appends into O(N squared); doubling gives amortized O(1).',
      'Performance-sensitive apps pre-allocate array size to avoid occasional resize pauses.',
      'Always state both time complexity and extra space complexity in interviews.'
    ],
    ['Big-O / Theta / Omega', 'Amortized Analysis', 'Geometric Resizing']
  ),
  makeDirect(
    'TECH-DSA-002',
    'Data Structures and Algorithms',
    'Linear Structures',
    'Easy',
    'Arrays vs Linked Lists Across Access, Insertion & Cache Performance',
    'Compare Arrays and Linked Lists across random access, middle insertions, memory overhead, and CPU cache performance.',
    'Arrays store elements side by side in continuous memory, so you can jump straight to any index in O(1) time and the CPU cache reads them very fast. However, inserting or deleting in the middle costs O(N) because other elements must shift. Linked lists store nodes scattered in memory with extra pointer fields, so inserting or removing a node takes O(1) once you already have its pointer. The downside is that finding an index takes O(N) traversal and scattered nodes cause slower CPU cache misses.',
    'A student marks array lets you jump to roll number 45 instantly, while a music playlist or LRU cache uses a doubly linked list to move items cleanly when you already hold a node reference.',
    [
      'Reaching the k-th node in a linked list still takes O(N) before you can splice it in O(1).',
      'In real benchmarks, arrays beat linked lists for looping because of contiguous memory.',
      'Doubly linked lists are great for O(1) removal when paired with a hash map, like in an LRU cache.'
    ],
    ['Arrays vs Linked Lists', 'CPU Cache Locality', 'Pointer Overhead']
  ),
  makeDirect(
    'TECH-DSA-003',
    'Data Structures and Algorithms',
    'Hashing',
    'Medium',
    'Hash Collisions: Separate Chaining vs Open Addressing & Load Factor',
    'How do hash tables resolve collisions, and why is resizing/rehashing necessary as load factor rises?',
    'A collision happens when two different keys map to the same array bucket in a hash table. Separate chaining fixes this by storing colliding entries in a linked list, or a balanced tree if a bucket gets too long, at that slot. Open addressing stores everything inside one flat array and searches nearby empty slots using rules like linear probing when a slot is taken. Load factor is the number of items divided by table size. As it gets too high, collisions slow lookups down, so the table doubles in size and rehashes all keys to stay O(1).',
    'Looking up a student by USN in a Java HashMap uses separate chaining, while Python dictionaries use cache-friendly open addressing.',
    [
      'Open addressing needs special deleted markers so searches do not stop too early over removed slots.',
      'Load factor equals number of elements divided by bucket capacity.',
      'A good hash function spreads keys evenly across buckets.'
    ],
    ['Hash Collisions', 'Chaining vs Open Addressing', 'Load Factor']
  ),
  makeDirect(
    'TECH-DSA-004',
    'Data Structures and Algorithms',
    'Monotonic Stack & Deque',
    'Medium',
    'Monotonic Stack Pattern & O(N) Proof',
    'How does a Monotonic Stack solve "Next Greater Element" and "Largest Rectangle in Histogram" in O(N) time despite nested loops?',
    'A monotonic stack keeps elements or indices strictly in increasing or decreasing order. For Next Greater Element, we scan the array and pop smaller waiting indices as soon as we see a larger number, then push the current index. Even though there is a while loop inside a for loop, each index is pushed once and popped at most once across the entire array. That means at most 2N total stack operations happen, proving the time complexity is O(N).',
    'Finding how many days until a warmer temperature or calculating daily stock spans uses a single-pass monotonic stack.',
    [
      'Store array indices instead of values so you can easily calculate widths and distances.',
      'A monotonic deque extends this idea to solve Sliding Window Maximum in O(N).',
      'Total pushes and pops are bounded by 2N, so runtime stays linear.'
    ],
    ['Monotonic Stack', 'Sliding Window Deque', 'Linear Proof']
  ),
  makeDirect(
    'TECH-DSA-005',
    'Data Structures and Algorithms',
    'Binary Trees',
    'Easy',
    'Tree Traversals: BFS vs Inorder, Preorder & Postorder',
    'Compare Level-Order BFS with Preorder, Inorder, and Postorder DFS traversals and state a practical use for each.',
    'These traversals visit tree nodes in different orders. Inorder visits Left, Root, Right and outputs sorted values on a Binary Search Tree. Preorder visits Root, Left, Right, which is useful for copying or saving a tree structure from the top down. Postorder visits Left, Right, Root so children finish before the parent, which helps calculate folder sizes or delete nodes safely. Level-order BFS uses a queue to visit nodes level by level, great for finding the shallowest match.',
    'Your computer calculates a folder total size by adding subfolder sizes first with postorder DFS, while searching the closest level in an org chart uses BFS.',
    [
      'DFS uses stack space equal to tree height; BFS uses queue space up to the widest level.',
      'You need Inorder plus either Preorder or Postorder to rebuild a unique binary tree.',
      'Use an explicit stack for very deep trees to avoid recursion stack overflow.'
    ],
    ['Tree Traversals', 'DFS vs BFS', 'Recursion Stack']
  ),
  makeDirect(
    'TECH-DSA-006',
    'Data Structures and Algorithms',
    'Balanced Trees',
    'Medium',
    'BST vs AVL vs Red-Black vs B+ Trees',
    'Why do raw BSTs fail, and how do AVL, Red-Black, and B+ Trees solve different performance goals?',
    'A plain Binary Search Tree turns into a slow linked list of O(N) height if you insert already sorted keys. AVL trees keep strict height balance, with left and right heights differing by at most 1, so lookups are as fast as possible at the cost of more rotations on writes. Red-Black trees allow a slightly looser balance so inserts and deletes need fewer rotations, making them great for in-memory maps. B+ Trees store many sorted keys inside each disk-sized node with linked leaf nodes, minimizing slow disk reads in databases.',
    'Java TreeMap uses Red-Black trees in memory, while MySQL and PostgreSQL use B+ Trees so range queries on millions of student records hit very few disk pages.',
    [
      'Use AVL for read-heavy memory data, Red-Black for mixed updates in memory, and B+ Trees for disk databases.',
      'B+ Trees keep actual data pointers at linked leaf nodes for fast range scans.',
      'Deleting a BST node with two children replaces it with its inorder successor.'
    ],
    ['AVL vs Red-Black', 'B+ Tree', 'Self-Balancing BST']
  ),
  makeDirect(
    'TECH-DSA-007',
    'Data Structures and Algorithms',
    'Sorting Algorithms',
    'Easy',
    'QuickSort vs MergeSort vs HeapSort & Stability',
    'Compare QuickSort, MergeSort, and HeapSort across worst-case time, auxiliary space, stability, and practical speed.',
    'MergeSort always runs in O(N log N) time and is stable, meaning equal items keep their original order, but it needs O(N) extra memory. QuickSort runs very fast in practice with O(log N) average stack space because of good cache behavior, though it is unstable and can hit O(N squared) with bad pivots unless you pick random pivots. HeapSort guarantees O(N log N) time in O(1) extra space, but it is unstable and usually slower in practice because it jumps around memory.',
    'Sorting a student list by marks while keeping roll-number ties in order needs a stable sort like MergeSort or Timsort, which Java and Python use for objects.',
    [
      'Stability matters when sorting by one field and then keeping ties ordered by a previous sort.',
      'Counting or Radix sort beats O(N log N) for small-range integers.',
      'Always pick a random pivot in QuickSort to avoid worst-case time on sorted input.'
    ],
    ['Sorting Tradeoffs', 'Timsort / Introsort', 'Stability']
  ),
  makeDirect(
    'TECH-DSA-008',
    'Data Structures and Algorithms',
    'Binary Search',
    'Medium',
    'Binary Search on Answer Space',
    'What is "Binary Search on Answer", and how do you spot problems where it applies?',
    'Binary Search on Answer is used when you need the minimum or maximum possible value that satisfies a condition, such as minimum speed or minimum box capacity. If the yes or no check follows a clean monotonic pattern, like false, false, true, true, you can binary search the possible answer range instead of an input array. For each middle value, a quick linear helper checks if that answer works. This turns tough optimization problems into O(N log Range) solutions.',
    'Deciding the smallest truck capacity needed to ship shopping orders within D days uses Binary Search on Answer between the heaviest box and the total weight.',
    [
      'Compute mid as low + (high - low) / 2 to avoid integer overflow.',
      'Always confirm the yes/no condition only switches once from false to true (or true to false).',
      'Pick tight low and high bounds so fewer binary search steps are needed.'
    ],
    ['Binary Search on Answer', 'Monotonic Check', 'Overflow Guard']
  ),
  makeDirect(
    'TECH-DSA-009',
    'Data Structures and Algorithms',
    'Shortest Path Algorithms',
    'Medium',
    'BFS vs Dijkstra vs Bellman-Ford vs Floyd-Warshall',
    'How do you pick cleanly between BFS, Dijkstra, Bellman-Ford, and Floyd-Warshall?',
    'Use BFS when all edges have equal weight, because it finds the shortest path in O(V + E) time. Use Dijkstra with a min-heap when edges have non-negative weights, giving O((V + E) log V) time from one starting node. Use Bellman-Ford when some edge weights are negative, since it handles them safely and can also detect negative cycles in O(VE) time. Use Floyd-Warshall when you need shortest paths between every pair of nodes on a small graph.',
    'A map app finding the fastest road route uses Dijkstra because travel times are positive, while a currency arbitrage checker uses Bellman-Ford to catch negative loops.',
    [
      'Dijkstra can give wrong answers if even one edge has a negative weight.',
      'Skip outdated entries popped from Dijkstra min-heap when their distance is larger than the saved best distance.',
      'For a directed acyclic graph, topological sort plus one pass finds shortest paths in O(V + E) even with negative weights.'
    ],
    ['Dijkstra', 'Bellman-Ford', 'Floyd-Warshall', '0-1 BFS']
  ),
  makeDirect(
    'TECH-DSA-010',
    'Data Structures and Algorithms',
    'Dynamic Programming',
    'Medium',
    'Top-Down Memoization vs Bottom-Up Tabulation & Space Rolling',
    'When does Dynamic Programming apply, and when do you prefer Tabulation over Memoization?',
    'Dynamic Programming works when a problem has overlapping subproblems, meaning the same smaller problems repeat, and optimal substructure, meaning the best overall answer is built from the best smaller answers. Top-down memoization writes natural recursion and saves computed answers in a cache. Bottom-up tabulation fills a table iteratively from small cases upward, which avoids recursion stack overflow and runs faster in loops. Tabulation also lets you drop a 2D table down to a 1D array when each row only needs the previous row.',
    'Comparing two student essays for edits or running git diff uses bottom-up DP so long files do not overflow the recursion stack.',
    [
      'Clearly define what dp[i] represents before writing any loop.',
      'In 1D 0/1 Knapsack, loop capacity backward so each item is used only once.',
      'Greedy fails on 0/1 Knapsack because you cannot break items into fractions.'
    ],
    ['Dynamic Programming', 'Memoization vs Tabulation', '1D Space Rolling']
  ),
  makeDirect(
    'TECH-DSA-011',
    'Data Structures and Algorithms',
    'Subarray Patterns',
    'Easy',
    'Sliding Window vs Prefix Sum + HashMap',
    'Why does variable-size Sliding Window work for positive numbers yet fail once negative numbers appear in "Subarray Sum Equals K"?',
    'A variable-size sliding window works only when adding a number grows the sum and removing one shrinks it. That stays true when all numbers are positive or zero. With negative numbers, moving the left pointer forward could actually increase the sum, so the window skips valid subarrays. In that case, we use a running prefix sum plus a hash map that counts how many times each earlier sum appeared. Checking how often currentSum minus K has appeared solves arrays with negative numbers in O(N) time.',
    'Counting days with total profit/loss equal to zero in a bank statement needs prefix sum plus a hash map because expenses are negative numbers.',
    [
      'Always check if inputs can be negative before choosing a variable sliding window.',
      'Put sum 0 with count 1 in the hash map before the loop starts.',
      'Fixed-size sliding windows of length k still work safely with negative numbers.'
    ],
    ['Sliding Window', 'Prefix Sum HashMap', 'Constraint Check']
  ),
  makeDirect(
    'TECH-DSA-012',
    'Data Structures and Algorithms',
    'Pointer Algorithms',
    'Easy',
    'Floyd Cycle Detection & Loop Entry Node',
    'Explain how Floyd Tortoise & Hare algorithm detects cycles in O(1) space and locates the exact cycle start node.',
    'We move a slow pointer one step at a time and a fast pointer two steps at a time. If there is a loop, the fast pointer gains one step per turn inside the loop and is guaranteed to meet the slow pointer in O(N) time and O(1) extra space. To find where the loop begins, reset one pointer back to the head and keep the other at the meeting spot. Moving both pointers one step at a time guarantees they meet right at the cycle entry node.',
    'This method detects accidental loops in a linked list of navigation steps or finds a duplicate number in a read-only array without extra memory.',
    [
      'Always check fast and fast.next are not null before moving fast by two steps.',
      'In phase two, move both pointers by only one step each time.',
      'It needs O(1) space, unlike a HashSet which takes O(N) space.'
    ],
    ['Floyd Tortoise & Hare', 'Cycle Start Proof', 'O(1) Space']
  ),
  makeDirect(
    'TECH-DSA-013',
    'Data Structures and Algorithms',
    'Spanning Trees',
    'Medium',
    'Kruskal vs Prim Minimum Spanning Tree',
    'Compare Kruskal and Prim MST algorithms and explain when each is faster.',
    'A Minimum Spanning Tree connects all vertices with the smallest total edge cost and no cycles. Kruskal sorts all edges by weight and adds the cheapest edge that does not create a cycle using Union-Find. It works best on sparse graphs with relatively few edges. Prim starts from one vertex and grows a single connected tree by always picking the cheapest edge to an unvisited node using a min-heap. Prim shines on dense graphs where almost every node connects to many others.',
    'Laying optical fiber cables across college buildings to connect the whole campus at the lowest cable cost is a classic Minimum Spanning Tree problem.',
    [
      'Any MST on a connected graph with V nodes has exactly V minus 1 edges.',
      'Dijkstra minimizes distance from one start node, while Prim minimizes total combined edge cost.',
      'Using path compression inside Union-Find makes Kruskal very fast.'
    ],
    ['Kruskal MST', 'Prim MST', 'Union-Find']
  ),
  makeDirect(
    'TECH-DSA-014',
    'Data Structures and Algorithms',
    'Greedy Algorithms',
    'Medium',
    'When Greedy Succeeds vs Fails (Counterexamples)',
    'Why does Greedy work cleanly on Interval Scheduling & Fractional Knapsack yet fail on 0/1 Knapsack & arbitrary Coin Change?',
    'Greedy algorithms pick whatever looks best right now without looking ahead. That works only when the local best choice is guaranteed to lead to the best overall answer. In interval scheduling, picking the meeting that finishes earliest leaves the most time for later meetings. In fractional knapsack, taking items with the highest value per weight works because you can take partial amounts. In 0/1 knapsack or custom coin sets like 1, 3, and 4 summing to 6, greedy gets trapped with wasted space, so you need DP instead.',
    'Scheduling the maximum number of club events in one college auditorium works with greedy by sorting events by earliest end time.',
    [
      'Always test a greedy idea on a tiny 3-item counterexample before trusting it.',
      'Sort interval scheduling by end time, not start time or duration.',
      'Standard rupee coins work with greedy, but unusual coin sets often need DP.'
    ],
    ['Greedy Choice Property', 'Interval Scheduling', 'DP vs Greedy']
  ),
  makeDirect(
    'TECH-DSA-015',
    'Data Structures and Algorithms',
    'String Matching',
    'Hard',
    'KMP LPS Array & Rabin-Karp Rolling Hash',
    'How does KMP achieve worst-case O(N + M) string matching without backtracking text index `i`?',
    'Normal string matching moves the text pointer backward on a mismatch, which can take O(N times M) time. KMP avoids backtracking by precomputing an LPS array for the pattern. LPS stands for Longest Proper Prefix that is also a Suffix. When a mismatch happens inside the pattern, KMP uses the LPS value to slide the pattern forward while keeping already matched characters aligned. Because the text pointer never moves backward, the whole search finishes in O(N + M) worst-case time.',
    'Searching a long log file for a specific keyword in a code editor uses KMP ideas, while checking student assignments for copied phrases often pairs Rabin-Karp rolling hashes with exact checks.',
    [
      'A proper prefix must be shorter than the substring itself.',
      'In Rabin-Karp, always compare characters directly when hashes match to guard against collisions.',
      'KMP guarantees linear worst-case time even on repetitive strings like AAAAAB.'
    ],
    ['KMP', 'LPS Failure Function', 'Rabin-Karp']
  ),
  makeDirect(
    'TECH-DSA-016',
    'Data Structures and Algorithms',
    'Backtracking',
    'Medium',
    'Backtracking Pruning & Duplicate Skipping',
    'Explain how Choose-Explore-Unchoose works in Backtracking and how early pruning + sorting stops exponential blowups.',
    'Backtracking searches for valid solutions one step at a time using three steps: choose an option, recursively explore what follows, and unchoose it on return so other branches start clean. Pruning means stopping a branch immediately as soon as it breaks a rule, like exceeding a target sum, instead of checking millions of dead ends. Sorting the input array also helps because you can easily skip repeated values at the same recursion level to avoid duplicate combinations.',
    'Building a college exam timetable or solving a Sudoku puzzle uses backtracking to undo bad placements early and skip invalid branches fast.',
    [
      'Use simple boolean arrays or bitmasks to check row and column conflicts in O(1) time.',
      'Sort the input first before skipping duplicate choices at the same loop level.',
      'If a problem asks only for the count of paths instead of listing them, try DP instead.'
    ],
    ['Backtracking', 'Constraint Pruning', 'State Restoration']
  ),
  makeDirect(
    'TECH-DSA-017',
    'Data Structures and Algorithms',
    'Range Query Trees',
    'Hard',
    'Prefix Sums vs Fenwick Tree (BIT) vs Segment Tree',
    'Compare Prefix Sums, Fenwick Trees, and Segment Trees for dynamic array range queries and updates.',
    'Prefix sums answer range sum questions in O(1) time when the array never changes, but updating one element takes O(N) time. A Fenwick Tree, also called a Binary Indexed Tree, handles both point updates and prefix sums in O(log N) time using simple index bit tricks and compact memory. A Segment Tree also runs updates and queries in O(log N) time, and it supports operations like range min, range max, and GCD that Fenwick trees cannot easily handle. With lazy propagation, a Segment Tree can even update a whole range in O(log N).',
    'A live contest leaderboard counting how many students scored below X uses a Fenwick tree, while tracking the highest score across any range of rounds uses a Segment Tree.',
    [
      'Fenwick trees work for invertible operations like sum or XOR; use Segment Trees for min or max.',
      'If the array never changes, a simple Prefix Sum or Sparse Table is faster and easier.',
      'In lazy Segment Trees, always push pending updates to children before diving deeper.'
    ],
    ['Fenwick Tree', 'Segment Tree', 'Lazy Propagation', 'Sparse Table']
  ),
  makeDirect(
    'TECH-DSA-018',
    'Data Structures and Algorithms',
    'Bit Manipulation',
    'Easy',
    'Essential Bit Tricks: Power of 2, Set Bits & XOR Unique Element',
    'Explain O(1) power-of-2 check, Brian Kernighan bit counting, and XOR duplicate cancellation cleanly.',
    'Three bit tricks show up often in interviews. First, a positive number n is a power of 2 if n bitwise AND (n minus 1) equals 0, because powers of 2 have only one 1-bit. Second, repeating n = n AND (n minus 1) clears the rightmost 1-bit each time, so the loop counts set bits faster than checking all 32 bits. Third, XORing a number with itself gives 0, and XORing with 0 leaves it unchanged. So XORing an entire array cancels every paired number and leaves only the single unique value in O(N) time and O(1) space.',
    'Compact permission flags in a student portal store multiple boolean settings like read, write, and admin inside a single integer using bits.',
    [
      'Always check n is greater than 0 before testing if n is a power of 2.',
      'When two unique elements exist among pairs, split them using any bit where the combined XOR is 1.',
      'The expression n AND negative n isolates the lowest set bit.'
    ],
    ['XOR Cancellation', 'Brian Kernighan', 'Bit Masks']
  ),
  makeDirect(
    'TECH-DSA-019',
    'Data Structures and Algorithms',
    'Heap Internals',
    'Medium',
    'Flat Array Heap Indexing & Floyd O(N) Build-Heap',
    'How does a Binary Heap avoid node pointers, and why does Floyd bottom-up `heapify()` build a heap in linear O(N) time?',
    'A binary heap is a complete binary tree, so every level fills cleanly from left to right with no gaps. Because of that, it fits neatly inside a flat 0-indexed array with zero pointers: for index i, left child is 2i + 1, right child is 2i + 2, and parent is (i - 1) / 2. Floyd bottom-up heapify skips all leaf nodes and sifts non-leaf nodes downward starting from the middle toward index 0. Most nodes sit near the bottom and move only 1 or 2 steps, so total work adds up to O(N) instead of O(N log N).',
    'Python heapq.heapify builds a priority queue in place in linear time so an app can pull top priority tickets quickly.',
    [
      'Removing an arbitrary non-root item in a plain heap takes O(N) search unless you track positions in a map.',
      'To keep the K largest elements, use a min-heap of size K.',
      'A min-heap of size K cleanly merges K sorted lists in O(N log K) time.'
    ],
    ['Binary Heap', 'O(N) Build Heap', 'Indexed Priority Queue']
  ),
  makeDirect(
    'TECH-DSA-020',
    'Data Structures and Algorithms',
    'Order Statistics',
    'Medium',
    'QuickSelect Average O(N) K-th Largest Lookup',
    'How does QuickSelect find the K-th smallest/largest element faster than `O(N log N)` full sorting?',
    'Full sorting puts every single item in order even when you only want the K-th element. QuickSelect picks a random pivot and partitions the array just like QuickSort, putting smaller items on the left and larger ones on the right. Then it recurses into only the one half that contains index k, throwing away the other half completely. On average the work drops by half each step, adding up to O(N) time and O(1) extra space. Picking a random pivot avoids the O(N squared) worst case on already sorted input.',
    'Finding the median response time or 95th percentile latency from thousands of server logs uses QuickSelect, which C++ provides in nth_element.',
    [
      'Always randomize the pivot so sorted inputs do not degrade performance to O(N squared).',
      'Use 3-way partitioning when the array contains many duplicate values.',
      'For live streaming data, use a min-heap of size K instead of QuickSelect.'
    ],
    ['QuickSelect', 'Random Pivot', 'C++ nth_element']
  ),

  // DSA — USE-CASE BASED (10)
  makeTechUseCase(
    'TECH-DSA-021',
    'Data Structures and Algorithms',
    'Streaming Median Telemetry',
    'Hard',
    'Maintaining Live Median Exam Completion Time Over Incoming Submissions',
    'Students finish an online exam one by one. The admin dashboard wants the live median completion time after every submission without re-sorting all past times.',
    'Keep track of a live running median with O(log N) inserts and O(1) reads.',
    'How do you compute the running median across a live stream of scores in `O(log N)` insert and `O(1)` read?',
    'Uses two balanced heaps: a max-heap for the smaller half and a min-heap for the larger half.',
    [
      'Explain why sorting the whole list after every submission takes too long.',
      'Keep a max-heap called low for the smaller half of times and a min-heap called high for the larger half.',
      'For each new value, push into low, move the top of low into high, and if high has more items, move its top back to low.',
      'Read the median in O(1): if total count is odd, return top of low; if even, average the tops of low and high.'
    ],
    'Re-sorting the full array every time a student submits takes O(N log N) per update, which gets slow fast. Instead, we split the numbers into two heaps: a max-heap holding the lower half and a min-heap holding the upper half. Keeping their sizes within 1 element keeps the exact middle values sitting right at the two heap tops. Each new submission inserts and rebalances in O(log N), while reading the live median takes O(1) time.',
    'A live college exam dashboard tracks the median completion time instantly as hundreds of students click submit.',
    [
      'Always push to low, move max to high, then rebalance to avoid tricky if-else bugs.',
      'Keep low size equal to high size, or exactly 1 larger.',
      'Use floating-point math when averaging the two middle values to avoid overflow or rounding loss.'
    ],
    ['Two Heaps', 'Streaming Median', 'Priority Queue']
  ),
  makeTechUseCase(
    'TECH-DSA-022',
    'Data Structures and Algorithms',
    'Directed Cycle Detection',
    'Medium',
    'Rejecting Circular Plugin Dependencies Before Saving Updates',
    'A plugin system tracks dependencies like A needs B. Adding C needs A when A needs B and B needs C creates an endless loop that crashes startup.',
    'Catch circular dependencies accurately without rejecting valid shared dependencies shaped like a diamond.',
    'How do you detect circular dependencies in a directed plugin graph, and why does a simple `visited` boolean give false alarms on DAGs?',
    'Uses 3-state DFS or Kahn topological BFS and explains why a plain visited flag fails on diamond shapes.',
    [
      'Show why a simple visited flag fails: in a valid diamond where A connects to B and C and both connect to D, seeing D twice is completely fine.',
      'Use 3-state DFS: 0 means unvisited, 1 means currently on the active recursion path, and 2 means completely done. Hitting state 1 proves a real cycle.',
      'Alternatively, run Kahn BFS using node in-degrees: if the number of processed nodes is less than total nodes, there is a cycle.'
    ],
    'A simple visited boolean gives false alarms on valid diamond graphs where two branches safely share the same helper module. To catch only real loops in a directed graph, we use 3-color DFS marking each node unvisited, visiting, or done. A cycle exists only if we reach a node that is currently marked visiting on our active path. For very deep graphs, iterative Kahn BFS avoids recursion limits and also gives a valid install order.',
    'Tools like npm, pip, and Maven check for circular package dependencies before installing libraries so builds never get stuck in an infinite loop.',
    [
      'Do not use a simple 2-state visited flag or undirected Union-Find for directed cycle detection.',
      'Only an edge to a node currently on the active call stack proves a directed cycle.',
      'Kahn BFS detects cycles in O(V + E) time without risking recursion stack overflow.'
    ],
    ['Directed Cycles', '3-Color DFS', 'Kahn Topological Sort']
  ),
  makeTechUseCase(
    'TECH-DSA-023',
    'Data Structures and Algorithms',
    'Log Search via Binary Search',
    'Easy',
    'Extracting Time-Window Slices From 10 Million Sorted Server Logs in Milliseconds',
    'A sorted server log file has 10 million entries. An engineer wants every entry recorded between 14:15:00 and 14:20:00.',
    'Find the exact start and end positions fast, even when many logs share the exact same timestamp.',
    'How do you find all records between two timestamps `[T1, T2]` inside a 10-million-row sorted array in milliseconds, handling duplicate timestamps accurately?',
    'Uses lower bound (first >= T1) and upper bound (first > T2) binary searches in O(log N + K).',
    [
      'Point out that a linear scan checks all 10 million entries and wastes time.',
      'Run lower bound binary search to find the very first index with timestamp greater than or equal to T1.',
      'Run upper bound binary search to find the very first index with timestamp strictly greater than T2.',
      'Return all logs between those two indices in O(log N + K) time.'
    ],
    'A standard binary search that stops as soon as mid equals target can land in the middle of duplicate timestamps and miss earlier or later logs. Running two boundary binary searches fixes this cleanly: lower bound finds the first log at or after T1, and upper bound finds the first log strictly after T2. Over 10 million sorted rows, each search takes about 24 steps, so we slice out the exact matching window in milliseconds.',
    'Searching college exam server logs for every student submission between 2:00 PM and 2:05 PM uses lower and upper bound binary search instead of scanning the full file.',
    [
      'Write loop boundaries carefully so binary search never gets stuck in an infinite loop.',
      'Using the half-open slice from lowerBound(T1) up to upperBound(T2) handles duplicate timestamps cleanly.',
      'The same trick works directly on sorted file byte offsets on disk.'
    ],
    ['Lower & Upper Bound', 'Binary Search', 'Log Slicing']
  ),
  makeTechUseCase(
    'TECH-DSA-024',
    'Data Structures and Algorithms',
    'K-Way Stream Merge',
    'Medium',
    'Merging Sorted Event Logs Across 16 Load-Balanced Servers Without Loading All Into RAM',
    'Sixteen web servers each create one sorted log file totaling 2 million events. Analytics needs a single sorted file without loading all 2 million lines into RAM.',
    'Merge K sorted files into one sorted output using minimal memory.',
    'How do you merge 16 pre-sorted log files totaling millions of entries into a single sorted output without loading and re-sorting everything in memory?',
    'Applies K-way merge using a min-heap of size K, running in O(N log K) time and O(K) memory.',
    [
      'Explain why combining all files and sorting again wastes time and gigabytes of RAM.',
      'Open each of the 16 files and push its first line along with its file ID into a min-heap of size 16.',
      'Pop the earliest timestamp, write it straight to the output file, and read the next line from that same file into the heap.',
      'Repeat until all files finish, using only O(K) RAM and O(N log K) time.'
    ],
    'Since each of the 16 server files is already sorted, throwing them together and sorting from scratch wastes work and memory. Instead, we open a reader for each file and keep a small min-heap of size 16 holding only the current front line from each file. We repeatedly pop the smallest timestamp, write it directly to disk, and push the next line from that same file. This merges 2 million rows in O(N log K) time using almost no RAM.',
    'Database external merge sort combines large sorted chunks on disk into one sorted table using a small min-heap.',
    [
      'Memory depends only on the number of files K (16), not the total lines N (2 million).',
      'Always close each file stream cleanly once it reaches the end.',
      'The exact same pattern powers external sorting when data is larger than RAM.'
    ],
    ['K-Way Merge', 'Min-Heap', 'External Merge Sort']
  ),
  makeTechUseCase(
    'TECH-DSA-025',
    'Data Structures and Algorithms',
    'Consistent Hashing Rings',
    'Hard',
    'Stopping Cache Stampedes When One Cache Node Drops Out of a Sharded Cluster',
    'Caching user profiles across 5 Redis servers using hash(id) mod 5 remaps about 80 percent of keys whenever 1 server restarts and mod 5 changes to mod 4, overloading the database.',
    'Keep almost all keys on the same cache server when servers are added or removed.',
    'Why does `hash(key) % N` cause massive cache misses when server count changes, and how does Consistent Hashing + Virtual Nodes fix it?',
    'Explains the consistent hash ring reducing key movement to about 1/N, plus virtual nodes for even load.',
    [
      'Show why changing mod 5 to mod 4 changes the bucket for almost every key at once.',
      'Place both servers and keys on a circular hash ring, and assign each key to the next server moving clockwise.',
      'When 1 of 5 servers fails, only the roughly 20 percent of keys owned by that server move to its neighbor.',
      'Add many virtual nodes per physical server around the ring so data spreads evenly without hot spots.'
    ],
    'Modulo hashing breaks down whenever server count changes, because hash mod 4 gives a totally different answer than hash mod 5 for almost every key. Consistent hashing solves this by placing both servers and keys on a circular ring, usually backed by a sorted map or array. Each key goes to the next clockwise server. When one of N servers drops out, only about 1 divided by N keys move. Adding virtual nodes for each server keeps load balanced evenly around the ring.',
    'Large distributed caches and databases like Cassandra and DynamoDB use consistent hashing with virtual nodes so restarting one machine does not trigger a database overload.',
    [
      'Without virtual nodes, a small cluster can give one server way too many keys.',
      'Finding the next clockwise server takes O(log(servers times vnodes)) with binary search or a TreeMap.',
      'Stronger servers can simply be given more virtual nodes.'
    ],
    ['Consistent Hashing', 'Virtual Nodes', 'Sharding']
  ),
  makeTechUseCase(
    'TECH-DSA-026',
    'Data Structures and Algorithms',
    'Shortest Grid Routing',
    'Medium',
    'Finding Shortest Obstacle-Free Path Across a Warehouse Grid',
    'A warehouse robot walks on a grid with clear aisles (0) and blocked shelves (1). It needs the fewest steps from start (0, 0) to target (r, c).',
    'Guarantee the shortest path without pushing duplicate cells into the queue.',
    'Why do you use BFS instead of DFS for shortest paths on an unweighted grid, and what common BFS queue bug blows up memory?',
    'Uses BFS for shortest unweighted paths and marks cells visited when pushing onto the queue, not when popping.',
    [
      'Explain that DFS may follow long detours and cannot guarantee the shortest route without checking every path.',
      'Use BFS because it explores all cells at distance d before moving to distance d + 1, reaching the target in minimum steps.',
      'Mark a cell visited right when pushing it into the queue, not when popping it, so neighbors are never added multiple times.',
      'For very large maps, mention A-star search with Manhattan distance as a faster upgrade.'
    ],
    'Because every step in the grid costs 1 move, BFS explores outward ring by ring and guarantees finding the shortest path in O(M times N) time, while DFS could wander down a long wrong path first. The most important bug to avoid is waiting to mark visited until you pop from the queue. If you do that, the same neighbor gets pushed many times and wastes memory. Always mark each cell visited the moment you enqueue it.',
    'Finding the shortest walk across a college campus map or solving a maze with equal step costs uses BFS with visited marked on enqueue.',
    [
      'Marking visited on dequeue can cause time limit or memory limit errors on open grids.',
      'Always check row and column bounds before reading the grid array.',
      'Store a parent coordinate map if you need to print the exact path taken.'
    ],
    ['Grid BFS', 'Visited on Enqueue', 'A* Search']
  ),
  makeTechUseCase(
    'TECH-DSA-027',
    'Data Structures and Algorithms',
    'Fuzzy Search & Edit Distance',
    'Medium',
    'Powering Fast "Did You Mean..." Typo Suggestions Over 50,000 Technical Terms',
    'When students make typos like algoritm or polymorpism in search, exact matching shows zero results.',
    'Rank close word matches accurately while keeping search fast across 50,000 words.',
    'How does Edit Distance (Levenshtein) work for spell-correction, and how do you avoid running O(L1 * L2) DP against 50,000 words on every query?',
    'Explains Levenshtein DP, quick length-difference pruning, 1D DP space, and BK-Tree or SymSpell scaling.',
    [
      'Explain Levenshtein edit distance: the fewest single-letter inserts, deletes, or replacements needed to turn one word into another using DP.',
      'Skip any word right away if its length differs from the query by more than max edits, like 2.',
      'Keep only two 1D rows during DP to save memory instead of a full 2D matrix.',
      'At scale, store dictionary words in a BK-Tree or SymSpell index so you do not scan all 50,000 words on every search.'
    ],
    'Levenshtein edit distance uses dynamic programming to count the smallest number of character insertions, deletions, and replacements needed to match two words. Running full DP against all 50,000 words on every search would be slow. We speed it up first by skipping words whose length differs by more than our allowed typos, like 2 letters. For even faster search at scale, we index words in a BK-Tree or SymSpell so only close candidate words are checked.',
    'When a student searches a shopping app for hedphones or types a typo in a library catalog, fuzzy matching suggests headphones right away.',
    [
      'Length difference greater than max edits lets you skip impossible words in O(1) time.',
      'Use rolling 1D DP rows instead of allocating big 2D arrays for every word.',
      'Damerau-Levenshtein also treats swapped neighbor letters as a single typo.'
    ],
    ['Edit Distance DP', 'BK-Tree', 'Fuzzy Pruning']
  ),
  makeTechUseCase(
    'TECH-DSA-028',
    'Data Structures and Algorithms',
    'Large Dataset Intersection',
    'Medium',
    'Computing Common Plagiarized Tokens Across Giant Files Under Strict Memory Limits',
    'You need unique common IDs appearing in two unsorted files: file A is 50 MB and file B is 4 GB, on a machine with only 512 MB of RAM.',
    'Find the unique intersection fast while staying safely within 512 MB of RAM.',
    'How do you find unique common elements between two huge unsorted datasets (`50 MB` and `4 GB`) on a 512 MB RAM machine?',
    'Loads only the smaller 50 MB file into a HashSet and streams the 4 GB file, plus explains hash bucketing if both files exceed RAM.',
    [
      'Put only the smaller 50 MB file into a HashSet, since it fits easily inside 512 MB of RAM.',
      'Stream the 4 GB file line by line without loading the whole file into memory.',
      'When an ID matches the HashSet, output it once and remove it from the set so there are no duplicates.',
      'If both files are bigger than RAM, hash both into matching small bucket files on disk and intersect each pair separately.'
    ],
    'You should never try to load the 4 GB file into memory. Because the 50 MB file fits comfortably inside 512 MB of RAM, we load only the 50 MB file into a HashSet. Then we read the 4 GB file one line at a time, check each ID against the set, print matches, and delete matched IDs from the set so duplicates are never printed twice. If both files were too large for RAM, we would hash-split both into smaller bucket files on disk and intersect matching pairs.',
    'Query engines like PostgreSQL and Spark keep the smaller table in memory as a hash table while streaming the bigger table to compute joins quickly.',
    [
      'Always build the HashSet from the smaller dataset.',
      'Remove matched keys from the set after emitting them to keep the output unique.',
      'Hash-partitioning into disk buckets handles files when both are larger than RAM.'
    ],
    ['Hash Intersection', 'Grace Hash Join', 'External Streaming']
  ),
  makeTechUseCase(
    'TECH-DSA-029',
    'Data Structures and Algorithms',
    'Uniform Stream Sampling',
    'Medium',
    'Picking 10 Fair Random Quiz Questions From an Unknown-Length Live Stream',
    'Quiz questions arrive one by one from a stream whose total length N is unknown ahead of time. You want 10 uniformly random questions using only O(10) memory.',
    'Pick K completely fair random items in one pass without knowing the total stream size.',
    'How does Reservoir Sampling pick K uniformly random items from a stream of unknown size N using just O(K) memory?',
    'Uses Reservoir Sampling with probability K / (i + 1) and contrasts it with Fisher-Yates for known-size arrays.',
    [
      'Put the first K streamed items directly into a reservoir array of size K.',
      'For each later item at 0-based index i (from K onward), pick a random integer j from 0 to i inclusive.',
      'If j is less than K, replace reservoir[j] with the new item.',
      'This guarantees every item seen so far has an equal K / N chance of ending up in the final sample.'
    ],
    'Reservoir Sampling lets you pick K fair random items without storing the whole stream or knowing its length upfront. You fill the reservoir array with the first K items. For every next item at 0-based index i, you pick a random number j between 0 and i inclusive, and if j is less than K, you overwrite reservoir[j] with the new item. By probability, every item in the stream ends up with the exact same K divided by N chance of being chosen using just O(K) RAM.',
    'A quiz platform picking 10 random practice questions from a live cursor of thousands of questions without loading them all uses Reservoir Sampling.',
    [
      'The random range from 0 to i must include i itself.',
      'It needs only a single forward pass over the stream.',
      'If all items already fit in an array with known size, Fisher-Yates shuffle is even simpler.'
    ],
    ['Reservoir Sampling', 'Fisher-Yates', 'Streaming Probability']
  ),
  makeTechUseCase(
    'TECH-DSA-030',
    'Data Structures and Algorithms',
    'Load Splitting Optimization',
    'Hard',
    'Assigning Sequential Review Batches Evenly Across K Evaluators to Minimize Peak Load',
    'A grading team has M ordered bundles of answer sheets taking durations [15, 35, 25, 45, 20] minutes. Three evaluators must take contiguous groups while making the busiest evaluator finish as early as possible.',
    'Find the smallest possible maximum workload assigned to any single evaluator.',
    'Given `M` ordered task durations and `K` workers taking contiguous slices, how do you minimize the maximum workload any single worker gets?',
    'Recognizes Split Array Largest Sum and solves it with Binary Search on Answer plus a greedy check.',
    [
      'Set the search range tightly: the peak load is at least the largest single bundle (low) and at most the sum of all bundles (high).',
      'Write a greedy helper that packs bundles in order into the current evaluator until adding the next would pass mid, then moves to the next evaluator.',
      'Check if total evaluators needed is at most K.',
      'Binary search mid: when it fits, record the answer and try smaller; when it does not, raise low.'
    ],
    'This is the classic Split Array Largest Sum problem, also called Painter Partition, solved using Binary Search on Answer. Since bundles stay in order and cannot be split, the best possible peak time must lie between the largest single bundle and the sum of all bundles. For any candidate limit mid, a simple O(M) greedy scan counts how many evaluators we need without exceeding mid. Binary search narrows right onto the smallest valid peak time in O(M log Sum) time.',
    'Splitting ordered exam paper bundles across three teachers or dividing log chunks across worker servers uses this exact binary search balancing method.',
    [
      'Phrases like minimize the maximum over contiguous groups strongly point to Binary Search on Answer.',
      'Start low at the maximum single task duration, not at zero.',
      'Greedy packing works because groups must stay contiguous.'
    ],
    ['Binary Search on Answer', 'Split Array Largest Sum', 'Load Balancing']
  )
];
