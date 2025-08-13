1. Three pieces of data to store for each book:
    - Book Title and Author.
    - Book ID - Unique number or tag identifying each book. 
    - Borrower ID - name or identifying information of the borrower or null if not borrowed.
    - Dates of borrowing and book return.


2. How to prevent the same book from being borrowed twice:
    - I would implement a status field in the book record (e.g., available: true/false).
    - When a borrow request is made, the system first checks if available is true.
    - If yes, it changes it to false and logs the borrowing details in a separate borrow_records table.
    - If no, it rejects the request with a message like "Book currently unavailable".


3. Scaling to 10,000 books and 1,000 users — what needs to change:
    1. Database System - Use a database system (e.g., MySQL or PostgreSQL) instead of a simple spreadsheet or flat file.
    2. Add indexes on Book ID and Borrower ID for faster search and retrieval.


4. Store book info and borrowing record together or separately — why?
   - Separately - This is to maintain data normalization and avoid duplication.
        1. Book Table: stores book details (ID, title, author, genre).
        2. Borrowing Table: stores borrowing events (book ID, borrower ID, borrow date, return date).
    - This approach avoids repeating book details in every borrow record and makes updates easier.
