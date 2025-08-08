import { useEffect, useState } from "react";
import type { IBook } from "../../../types/Book";
import "./ManageBooks.scss";
import bookService from "../../../services/book.services";
import { Button, TextField, IconButton, InputAdornment, TableContainer, Paper, Table, TableRow, TableHead, TableCell, TableBody } from "@mui/material";
import {
    Add as AddIcon,
    Edit as EditIcon,
    Delete as DeleteIcon,
    Close as CloseIcon
} from '@mui/icons-material';
import BookDialog from "../../../components/specific/book.dialog";

export default function ManageBooksPage() {
    const [books, setBooks] = useState<IBook[]>([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [filteredBooks, setFilteredBooks] = useState<IBook[]>([]);
    const [dialogOpen, setDialogOpen] = useState(false);
    const [editingBook, setEditingBook] = useState<IBook | null>(null);

    useEffect(() => {
        const fetchBooks = async () => {
            try {
                const allBooks = await bookService.getAllBooks();
                setBooks(allBooks);
                setFilteredBooks(allBooks);
            } catch (error) {
                console.error('Lỗi khi tải sách:', error);
            }
        };

        fetchBooks();
    }, []);

    const handleSearch = () => {
        const keyword = searchTerm.toLowerCase();
        const filtered = books.filter(book =>
            book.title.toLowerCase().includes(keyword) ||
            book.author?.join(', ').toLowerCase().includes(keyword)
        );
        setFilteredBooks(filtered);
    };

    const clearSearch = () => {
        setSearchTerm('');
        setFilteredBooks(books);
    };

    const openAddBookDialog = () => {
        setEditingBook(null);
        setDialogOpen(true);
    };

    const openEditBookDialog = (book: IBook) => {
        setEditingBook(book);
        setDialogOpen(true);
    };

    const deleteBook = async (bookId: string) => {
        if (!window.confirm('Bạn có chắc chắn muốn xóa sách này?')) return;

        try {
            await bookService.deleteBook(bookId);
            setBooks((prev) => prev.filter((b) => b._id !== bookId));
            setFilteredBooks((prev) => prev.filter((b) => b._id !== bookId));
        } catch (error) {
            console.error('Lỗi khi xóa sách:', error);
            alert('Không thể xóa sách. Vui lòng thử lại.');
        }
    };

    const handleSave = async (book: IBook) => {
        try {
            if (editingBook) {
                const updated = await bookService.updateBook(editingBook._id, book);
                setBooks((prev) =>
                    prev.map((b) => (b._id === editingBook._id ? updated : b))
                );
            } else {
                const created = await bookService.createBook(book);
                setBooks((prev) => [...prev, created]);
            }

            setFilteredBooks(() => {
                const keyword = searchTerm.toLowerCase();
                return books.filter(book =>
                    book.title.toLowerCase().includes(keyword) ||
                    book.author?.join(', ').toLowerCase().includes(keyword)
                );
            });

            setDialogOpen(false);
        } catch (error) {
            console.error("Lỗi khi lưu sách:", error);
            alert("Lưu sách thất bại.");
        }
    };

    return (
        <div className="book-manager" style={{ padding: 24 }}>
            <h2>Quản lý Sách</h2>

            <div style={{ display: 'flex', alignItems: 'center', marginBottom: 20, gap: 16 }}>
                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={openAddBookDialog}
                    color="primary"
                >
                    Thêm Sách
                </Button>

                <TextField
                    label="Tìm kiếm"
                    variant="outlined"
                    size="small"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                    InputProps={{
                        endAdornment: searchTerm && (
                            <InputAdornment position="end">
                                <IconButton onClick={clearSearch}>
                                    <CloseIcon />
                                </IconButton>
                            </InputAdornment>
                        ),
                    }}
                />
            </div>

            <TableContainer component={Paper} elevation={3}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell><strong>Tiêu đề</strong></TableCell>
                            <TableCell><strong>Tác giả</strong></TableCell>
                            <TableCell><strong>Giá</strong></TableCell>
                            <TableCell><strong>Năm XB</strong></TableCell>
                            <TableCell><strong>Hành động</strong></TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {filteredBooks.length > 0 ? (
                            filteredBooks.map((book) => (
                                <TableRow key={book._id}>
                                    <TableCell>{book.title}</TableCell>
                                    <TableCell>{book.author?.join(', ') || 'N/A'}</TableCell>
                                    <TableCell>{book.price?.toLocaleString()} đ</TableCell>
                                    <TableCell>{book.first_publish_year || 'N/A'}</TableCell>
                                    <TableCell>
                                        <IconButton color="primary" onClick={() => openEditBookDialog(book)}>
                                            <EditIcon />
                                        </IconButton>
                                        <IconButton color="error" onClick={() => deleteBook(book._id)}>
                                            <DeleteIcon />
                                        </IconButton>
                                    </TableCell>
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={5} align="center">
                                    Không có sách nào.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </TableContainer>
            <BookDialog
                open={dialogOpen}
                onClose={() => setDialogOpen(false)}
                onSave={handleSave}
                initialData={editingBook || {}}
                dialogTitle={editingBook ? 'Chỉnh sửa sách' : 'Thêm sách'}
            />

        </div>

    );
}
