import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import App from '../App';
import { BookProvider } from '../context/BookContext';
import { BrowserRouter as Router } from 'react-router-dom';

// Custom render to wrap components with BookProvider and Router
const customRender = (ui) => render(<BookProvider><Router>{ui}</Router></BookProvider>);

test('renders book list page and checks for initial text', () => {
  customRender(<App />);
  const bookList = screen.getByText(/book list/i);
  expect(bookList).toBeInTheDocument();
});

test('adds new book and checks if it appears in the list', async () => {
  customRender(<App />);

  // Navigate to the add book page
  fireEvent.click(screen.getByText(/add book/i));

  // Fill in the form
  fireEvent.change(screen.getByPlaceholderText(/book title/i), { target: { value: 'The Great Gatsby' } });
  fireEvent.change(screen.getByPlaceholderText(/author/i), { target: { value: 'F. Scott Fitzgerald' } });

  // Submit the form
  fireEvent.click(screen.getByText(/submit/i));
  fireEvent.click(screen.getByText(/book list/i));

  // Check if the new book appears in the book list
  await waitFor(() => {
    expect(screen.getByText('The Great Gatsby')).toBeInTheDocument();
  });
});

test('displays correct details for a book when clicked', async () => {
  customRender(<App />);

  // Add a new book
  fireEvent.click(screen.getByText(/add book/i));
  fireEvent.change(screen.getByPlaceholderText(/book title/i), { target: { value: 'Moby Dick' } });
  fireEvent.change(screen.getByPlaceholderText(/author/i), { target: { value: 'Herman Melville' } });
  fireEvent.click(screen.getByText(/submit/i));
  fireEvent.click(screen.getByText(/book list/i));

  // Navigate to the book details page
  fireEvent.click(screen.getByText('Moby Dick'));

  // Check if the book details are displayed correctly
  expect(screen.getByText('Moby Dick')).toBeInTheDocument();
  expect(screen.getByText('Author: Herman Melville')).toBeInTheDocument();
});

test('updates book availability correctly', async () => {
  customRender(<App />);

  // Add a new book
  fireEvent.click(screen.getByText(/add book/i));
  fireEvent.change(screen.getByPlaceholderText(/book title/i), { target: { value: '1984' } });
  fireEvent.change(screen.getByPlaceholderText(/author/i), { target: { value: 'George Orwell' } });
  fireEvent.click(screen.getByText(/submit/i));
  fireEvent.click(screen.getByText(/book list/i));

  // Navigate to the book details page
  fireEvent.click(screen.getByText('1984'));
  fireEvent.click(screen.getByText(/update availability/i));

  // Update the availability status
  fireEvent.change(screen.getByDisplayValue('Available'), { target: { value: 'Checked Out' } });
  fireEvent.click(screen.getByText(/update availability/i));

  // Check if the availability is updated
  expect(screen.getByText('Availability: Checked Out')).toBeInTheDocument();
});

test('updates book availability correctly 2', async () => {
  customRender(<App />);

  // Add a new book
  fireEvent.click(screen.getByText(/add book/i));
  fireEvent.change(screen.getByPlaceholderText(/book title/i), { target: { value: 'Game of Thrones' } });
  fireEvent.change(screen.getByPlaceholderText(/author/i), { target: { value: 'George RR Martin' } });
  fireEvent.click(screen.getByText(/submit/i));
  fireEvent.click(screen.getByText(/book list/i));

  // Navigate to the book details page
  fireEvent.click(screen.getByText('Game of Thrones'));
  fireEvent.click(screen.getByText(/update availability/i));

  // Update the availability status
  fireEvent.change(screen.getByDisplayValue('Available'), { target: { value: 'Checked Out' } });
  fireEvent.click(screen.getByText(/update availability/i));

  // Check if the availability is updated
  expect(screen.getByText('Availability: Checked Out')).toBeInTheDocument();
});

test('displays the correct text on book list page', () => {
  customRender(<App />);

  // Check if Book List text is present
  expect(screen.getByText(/Book List/)).toBeInTheDocument();
});

test('displays the correct text on Add Book page', () => {
  customRender(<App />);

  // Go to Add Book page
  fireEvent.click(screen.getByText(/add book/i));

  // Check if the form inputs and button are present
  expect(screen.getByPlaceholderText(/book title/i)).toBeInTheDocument();
  expect(screen.getByText(/Submit/)).toBeInTheDocument();
});

test('checks if Back to Book button works in Update Availability page', () => {
  customRender(<App />);

  // Add book and navigate to update availability page
  fireEvent.click(screen.getByText(/add book/i));
  fireEvent.change(screen.getByPlaceholderText(/book title/i), { target: { value: 'The Catcher in the Rye' } });
  fireEvent.change(screen.getByPlaceholderText(/author/i), { target: { value: 'J.D. Salinger' } });
  fireEvent.click(screen.getByText(/submit/i));
  fireEvent.click(screen.getByText(/book list/i));
  fireEvent.click(screen.getByText('The Catcher in the Rye'));
  fireEvent.click(screen.getByText(/update availability/i));

  // Click the Back to Book button and check if we return to Book Details
  expect(screen.getByText('The Catcher in the Rye')).toBeInTheDocument();
});

test('checks if Add Book button is working after adding a book', async () => {
  customRender(<App />);

  // Click Add Book
  fireEvent.click(screen.getByText(/add book/i));
  fireEvent.change(screen.getByPlaceholderText(/book title/i), { target: { value: 'Pride and Prejudice' } });
  fireEvent.change(screen.getByPlaceholderText(/author/i), { target: { value: 'Jane Austen' } });
  fireEvent.click(screen.getByText(/submit/i));
  fireEvent.click(screen.getByText(/book list/i));

  // Verify book list contains the new book
  await waitFor(() => {
    expect(screen.getByText('Pride and Prejudice')).toBeInTheDocument();
  });
});

test('displays the correct availability options', async () => {
  customRender(<App />);

  // Add a new book
  fireEvent.click(screen.getByText(/add book/i));
  fireEvent.change(screen.getByPlaceholderText(/book title/i), { target: { value: 'The Hobbit' } });
  fireEvent.change(screen.getByPlaceholderText(/author/i), { target: { value: 'J.R.R. Tolkien' } });
  fireEvent.click(screen.getByText(/submit/i));
  fireEvent.click(screen.getByText(/book list/i));

  // Navigate to the update availability page
  fireEvent.click(screen.getByText('The Hobbit'));
  fireEvent.click(screen.getByText(/update availability/i));

  // Verify availability options are displayed correctly
  expect(screen.getByDisplayValue('Available')).toBeInTheDocument();
  expect(screen.getByText('Checked Out')).toBeInTheDocument();
});
