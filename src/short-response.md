Short Response
==============

Question 1
----------

For each scenario, identify whether the relationship is **inheritance** or **composition**, and provide a brief explanation.

For example, a `Notification` and an `EmailNotification` have an inheritance relationship because "an email notification is a type of notification". Meanwhile a library and a book have a composition relationship because "a library has many books".

1.  A `House` class and a `Room` class - composition
    
2.  A `Bicycle` class and a `Vehicle` class - inheritance
    
3.  A `School` class and a `Teacher` class - composition
    
4.  A `Penguin` class and a `Bird` class - inheritance
    
5.  A `Order` class and an `OrderItem` class - composition
    
6.  A `CheckingAccount` class and a `BankAccount` class - inheritance
    

### Response 1

1.  A house has one to many rooms
    
2.  A bicycle is a type of vehicle 
    
3.  A school has teachers, but a teacher is not a type of school
    
4.  A penguin is a type of bird 
    
5.  An order has items, but the items are not a type of order
    
6.  A checking account is a type of bank account
    

* * *

Question 2
----------

When designing a class, you must decide which properties should be **public** and which should be **private**.

a) What is the purpose of making a property private?

b) In the `Library` class from Problem 2, the `books` and `checkedOut` arrays are private while the `name` property is public. Explain why this design choice makes sense. What could go wrong if `books` and `checkedOut` were public?

### Response 2

a) The purpose of making a property private is to prevent unwanted modification and keep it from being affected by external code.

b) It makes sense to make the books and checkedOut arrays private and the name property public because

* * *

Question 3
----------

The following `BankAccount` class does **NOT** demonstrate good encapsulation. Review the code and answer the questions below.

    class BankAccount {
      constructor(ownerName, initialBalance) {
        this.ownerName = ownerName;
        this.balance = initialBalance;
        this.transactions = [];
      }
    
      deposit(amount) {
        this.balance += amount;
        this.transactions.push({ type: 'deposit', amount });
      }
    
      withdraw(amount) {
        this.balance -= amount;
        this.transactions.push({ type: 'withdrawal', amount });
      }
    }
    
    // Example usage that demonstrates the problem:
    const account = new BankAccount("Alice", 1000);
    account.balance = 1000000;  // Uh oh! Anyone can modify the balance directly
    account.transactions = [];   // Uh oh! Transaction history can be erased

a) Identify which properties should be made private and explain why.

b) Rewrite the `BankAccount` class with proper encapsulation. Include:

*   Private properties where appropriate
    
*   Getter methods to access private data
    
*   Any necessary modifications to existing methods
    

c) Explain why the `withdraw` method in the original code has a logic flaw, and fix it in your rewritten class.

### Response 3

a) Your response...

b) Your rewritten class...

    // Write your fixed BankAccount class here

c) Your response...