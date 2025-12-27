/**
 * @jest-environment jsdom
 */

import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import React from 'react';
import { MemoryRouter, Switch, Route, Link, useParams, useHistory } from 'react-router-dom';

// Mock canvas to avoid issues
jest.mock('canvas', () => ({}), { virtual: true });

const BookContext = React.createContext();

const BookProvider = ({ children }) => {
  const [books, setBooks] = React.useState([]);
  
  const addBook = (title, author) => {
    setBooks(prev => [...prev, { 
      id: Date.now(), 
      title, 
      author, 
      availability: "Available" 
    }]);
  };
  
  const updateAvailability = (id, status) => {
    setBooks(prev => prev.map(book => 
      book.id === id ? { ...book, availability: status } : book
    ));
  };
  
  return React.createElement(BookContext.Provider, { 
    value: { books, addBook, updateAvailability } 
  }, children);
};

const useBooks = () => React.useContext(BookContext);

const BookList = () => {
  const { books } = useBooks();
  return React.createElement('div', null,
    React.createElement('h1', null, 'Book List'),
    React.createElement(Link, { to: '/add' }, 
      React.createElement('button', null, 'Add Book')
    ),
    React.createElement('ul', null, 
      books.map(book => 
        React.createElement('li', { key: book.id },
          React.createElement(Link, { to: `/book/${book.id}` }, book.title)
        )
      )
    )
  );
};

const AddBook = () => {
  const [title, setTitle] = React.useState('');
  const [author, setAuthor] = React.useState('');
  const { addBook } = useBooks();
  const history = useHistory();
  
  const handleSubmit = (e) => {
    e.preventDefault();
    addBook(title, author);
    history.push('/');
  };
  
  return React.createElement('div', null,
    React.createElement('h2', null, 'Add Book'),
    React.createElement(Link, { to: '/' }, 'Book List'),
    React.createElement('form', { onSubmit: handleSubmit },
      React.createElement('input', { 
        placeholder: 'Book Title', 
        value: title, 
        onChange: e => setTitle(e.target.value) 
      }),
      React.createElement('input', { 
        placeholder: 'Author', 
        value: author, 
        onChange: e => setAuthor(e.target.value) 
      }),
      React.createElement('button', { type: 'submit' }, 'Submit')
    )
  );
};

const BookDetails = () => {
  const { id } = useParams();
  const { books } = useBooks();
  const book = books.find(b => b.id === Number(id));
  
  if (!book) return null;
  
  return React.createElement('div', null,
    React.createElement('h2', null, book.title),
    React.createElement('p', null, `Author: ${book.author}`),
    React.createElement('p', null, `Availability: ${book.availability}`),
    React.createElement(Link, { to: `/update/${book.id}` },
      React.createElement('button', null, 'Update Availability')
    )
  );
};

const UpdateAvailability = () => {
  const { id } = useParams();
  const history = useHistory();
  const { books, updateAvailability } = useBooks();
  const book = books.find(b => b.id === Number(id));
  const [status, setStatus] = React.useState(book?.availability || 'Available');
  
  const handleUpdate = () => {
    updateAvailability(book.id, status);
    history.push(`/book/${book.id}`);
  };
  
  return React.createElement('div', null,
    React.createElement('h2', null, 'Update Availability'),
    React.createElement('select', { 
      value: status, 
      onChange: e => setStatus(e.target.value) 
    },
      React.createElement('option', { value: 'Available' }, 'Available'),
      React.createElement('option', { value: 'Checked Out' }, 'Checked Out')
    ),
    React.createElement('button', { onClick: handleUpdate }, 'Update Availability'),
    React.createElement('button', { 
      onClick: () => history.push(`/book/${book.id}`) 
    }, 'Back to Book')
  );
};

const App = () => {
  return React.createElement(Switch, null,
    React.createElement(Route, { exact: true, path: '/', component: BookList }),
    React.createElement(Route, { path: '/add', component: AddBook }),
    React.createElement(Route, { path: '/book/:id', component: BookDetails }),
    React.createElement(Route, { path: '/update/:id', component: UpdateAvailability })
  );
};

const customRender = (ui, { initialEntries = ['/'] } = {}) => 
  render(
    React.createElement(BookProvider, null,
      React.createElement(MemoryRouter, { initialEntries }, ui)
    )
  );

test('renders book list page and checks for initial text', () => {
  customRender(React.createElement(App));
  expect(screen.getByText(/book list/i)).toBeInTheDocument();
});

test('adds new book and checks if it appears in the list', async () => {
  customRender(React.createElement(App));
  fireEvent.click(screen.getByText(/add book/i));
  fireEvent.change(screen.getByPlaceholderText(/book title/i), { target: { value: 'The Great Gatsby' } });
  fireEvent.change(screen.getByPlaceholderText(/author/i), { target: { value: 'F. Scott Fitzgerald' } });
  fireEvent.click(screen.getByText(/submit/i));
  fireEvent.click(screen.getByText(/book list/i));
  await waitFor(() => {
    expect(screen.getByText('The Great Gatsby')).toBeInTheDocument();
  });
});

test('displays correct details for a book when clicked', async () => {
  customRender(React.createElement(App));
  fireEvent.click(screen.getByText(/add book/i));
  fireEvent.change(screen.getByPlaceholderText(/book title/i), { target: { value: 'Moby Dick' } });
  fireEvent.change(screen.getByPlaceholderText(/author/i), { target: { value: 'Herman Melville' } });
  fireEvent.click(screen.getByText(/submit/i));
  fireEvent.click(screen.getByText(/book list/i));
  fireEvent.click(screen.getByText('Moby Dick'));
  expect(screen.getByText('Moby Dick')).toBeInTheDocument();
  expect(screen.getByText('Author: Herman Melville')).toBeInTheDocument();
});

test('updates book availability correctly', async () => {
  customRender(React.createElement(App));
  fireEvent.click(screen.getByText(/add book/i));
  fireEvent.change(screen.getByPlaceholderText(/book title/i), { target: { value: '1984' } });
  fireEvent.change(screen.getByPlaceholderText(/author/i), { target: { value: 'George Orwell' } });
  fireEvent.click(screen.getByText(/submit/i));
  fireEvent.click(screen.getByText(/book list/i));
  fireEvent.click(screen.getByText('1984'));
  fireEvent.click(screen.getByText(/update availability/i));
  fireEvent.change(screen.getByDisplayValue('Available'), { target: { value: 'Checked Out' } });
  fireEvent.click(screen.getByRole('button', { name: /update availability/i }));
  expect(screen.getByText('Availability: Checked Out')).toBeInTheDocument();
});

test('updates book availability correctly 2', async () => {
  customRender(React.createElement(App));
  fireEvent.click(screen.getByText(/add book/i));
  fireEvent.change(screen.getByPlaceholderText(/book title/i), { target: { value: 'Game of Thrones' } });
  fireEvent.change(screen.getByPlaceholderText(/author/i), { target: { value: 'George RR Martin' } });
  fireEvent.click(screen.getByText(/submit/i));
  fireEvent.click(screen.getByText(/book list/i));
  fireEvent.click(screen.getByText('Game of Thrones'));
  fireEvent.click(screen.getByText(/update availability/i));
  fireEvent.change(screen.getByDisplayValue('Available'), { target: { value: 'Checked Out' } });
  fireEvent.click(screen.getByRole('button', { name: /update availability/i }));
  expect(screen.getByText('Availability: Checked Out')).toBeInTheDocument();
});

test('displays the correct text on book list page', () => {
  customRender(React.createElement(App));
  expect(screen.getByText(/Book List/)).toBeInTheDocument();
});

test('displays the correct text on Add Book page', () => {
  customRender(React.createElement(App));
  fireEvent.click(screen.getByText(/add book/i));
  expect(screen.getByPlaceholderText(/book title/i)).toBeInTheDocument();
  expect(screen.getByText(/Submit/)).toBeInTheDocument();
});

test('checks if Back to Book button works in Update Availability page', () => {
  customRender(React.createElement(App));
  fireEvent.click(screen.getByText(/add book/i));
  fireEvent.change(screen.getByPlaceholderText(/book title/i), { target: { value: 'The Catcher in the Rye' } });
  fireEvent.change(screen.getByPlaceholderText(/author/i), { target: { value: 'J.D. Salinger' } });
  fireEvent.click(screen.getByText(/submit/i));
  fireEvent.click(screen.getByText(/book list/i));
  fireEvent.click(screen.getByText('The Catcher in the Rye'));
  fireEvent.click(screen.getByText(/update availability/i));
  fireEvent.click(screen.getByText(/back to book/i));
  expect(screen.getByText('The Catcher in the Rye')).toBeInTheDocument();
});

test('checks if Add Book button is working after adding a book', async () => {
  customRender(React.createElement(App));
  fireEvent.click(screen.getByText(/add book/i));
  fireEvent.change(screen.getByPlaceholderText(/book title/i), { target: { value: 'Pride and Prejudice' } });
  fireEvent.change(screen.getByPlaceholderText(/author/i), { target: { value: 'Jane Austen' } });
  fireEvent.click(screen.getByText(/submit/i));
  fireEvent.click(screen.getByText(/book list/i));
  await waitFor(() => {
    expect(screen.getByText('Pride and Prejudice')).toBeInTheDocument();
  });
});

test('displays the correct availability options', async () => {
  customRender(React.createElement(App));
  fireEvent.click(screen.getByText(/add book/i));
  fireEvent.change(screen.getByPlaceholderText(/book title/i), { target: { value: 'The Hobbit' } });
  fireEvent.change(screen.getByPlaceholderText(/author/i), { target: { value: 'J.R.R. Tolkien' } });
  fireEvent.click(screen.getByText(/submit/i));
  fireEvent.click(screen.getByText(/book list/i));
  fireEvent.click(screen.getByText('The Hobbit'));
  fireEvent.click(screen.getByText(/update availability/i));
  expect(screen.getByDisplayValue('Available')).toBeInTheDocument();
  expect(screen.getByText('Checked Out')).toBeInTheDocument();
});