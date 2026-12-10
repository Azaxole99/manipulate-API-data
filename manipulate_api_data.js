// TODO: Fetch all books and use filter() to keep only the Fantasy books

fetch("https://matthew-dean-brown.github.io/lifechoices_api/")
  .then((res) => res.json())
  .then((books) => {
    const filteredBooks = books.books.filter(
      (book) => book.genre === "Fantasy",
    );
    console.log(filteredBooks);
  })
  .catch((error) => console.error("Error:", error));

// TODO: Use sort() to order the books by rating, highest first

fetch("https://matthew-dean-brown.github.io/lifechoices_api/")
  .then((res) => res.json())
  .then((books) => {
    const sortedBooks = books.books.sort((a, b) => b.rating - a.rating);
    console.log(sortedBooks);
  })
  .catch((error) => console.error("Error fetching books:", error));

// TODO: Use find() to get the first book published before 1950

fetch("https://matthew-dean-brown.github.io/lifechoices_api/")
  .then((res) => res.json())
  .then((books) => {
    const firstBook = books.books.find((u) => u.year < 1950);
    console.log(firstBook);
    return books;
  })
  .catch((error) => console.error("Error:", error));

// TODO: Use reduce() to work out the average number of pages, rounded to one decimal place

fetch("https://matthew-dean-brown.github.io/lifechoices_api/")
  .then((res) => res.json())
  .then(({ books }) => {
    const averageNumberOfPages = books.reduce(
      (acc, book) => acc + book.pages,
      0,
    );
    const average = (averageNumberOfPages / books.length).toFixed(1);
    console.log(`Average pages: ${average}`);
  });
// TODO: Fetch the authors and add an authorName property to each book using its authorId

fetch("https://matthew-dean-brown.github.io/lifechoices_api/")
  .then((res) => res.json())
  .then(({ books, authors }) => {
    const authorBook = books.map((book) => {
      const author = authors.find((a) => a.id === book.authorId);
      return {
        ...book,
        authorName: author ? author.name : "Unknown Author",
      };
    });
    console.log(authorBook);
  })
  .catch((error) => console.error("Error:", error));

// TODO: Fetch a single author by id (/authors/6) and use filter() on the books to list the titles they wrote

fetch('https://matthew-dean-brown.github.io/lifechoices_api/')
  .then(res => res.json())
  .then(({ authors, books }) => {
    const author = authors.find(a => a.id === 6);
    if (author) {
      const authorBooks = books
        .filter(book => book.authorId === author.id)
        .map(book => book.title);
      
      console.log(`Books by ${author.name}:`, authorBooks);
    }
  })
  .catch(error => console.error('Error:', error));

// TODO: Fetch the loans for one member using a query string (/loans?memberId=1) and log how many books they have borrowed

fetch('https://matthew-dean-brown.github.io/lifechoices_api/')
  .then(res => res.json())
  .then(({ loans }) => {
    const memberLoan = loans.filter(loan => loan.memberId === 1);
    console.log(`Member 1 has borrowed ${memberLoan.length} books.`);
  })
  .catch(error => console.error('Error:', error));