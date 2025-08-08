import { useForm } from "react-hook-form";
import type { IBook } from "../../types/Book";
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, FormControl, InputLabel, MenuItem, Select, TextField } from "@mui/material";
import { useEffect } from "react";
import type { BookForm } from "../../types/BookForm";

type Props = {
    open: boolean;
    onClose: () => void;
    onSave: (book: IBook) => void;
    initialData?: Partial<IBook>;
    dialogTitle: string;
};

export default function BookDialog({
    open, onClose, onSave, initialData = {}, dialogTitle
}: Props) {
    const currentYear = new Date().getFullYear();

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm<BookForm>({
        defaultValues: {
            title: '',
            author: [],
            price: 0,
            first_publish_year: undefined,
            coverUrl: '',
            description: '',
            cover: undefined,
            openLibraryId: '',
            source: 'manual',
            ...initialData,
        },
    });

    useEffect(() => {
        if (initialData) {
            reset({
                ...initialData,
                author: Array.isArray(initialData.author)
                    ? initialData.author.join(', ')
                    : initialData.author || '',
            });
        }
    }, [initialData, reset]);
    const handleFormSubmit = (data: any) => {
        const formattedData: IBook = {
            ...data,
            author: data.author?.split(',').map((a: string) => a.trim()),
        };
        onSave(formattedData);
        reset();
    }

    const handleClose = () => {
        onClose();
        reset();
    };

    return (
        <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
            <DialogTitle>{dialogTitle}</DialogTitle>
            <DialogContent>
                <form id="book-form" onSubmit={handleSubmit(handleFormSubmit)}>
                    <TextField
                        label="Tiêu đề"
                        fullWidth
                        margin="normal"
                        {...register('title', { required: 'Vui lòng nhập tiêu đề' })}
                        error={!!errors.title}
                        helperText={errors.title?.message}
                    />

                    <TextField
                        label="Tác giả"
                        fullWidth
                        margin="normal"
                        {...register('author', { required: 'Vui lòng nhập tác giả' })}
                        helperText="Nhập nhiều tác giả cách nhau bằng dấu phẩy (,)"
                        error={!!errors.author}
                    />

                    <TextField
                        label="Giá"
                        type="number"
                        fullWidth
                        margin="normal"
                        {...register('price', {
                            required: 'Vui lòng nhập giá',
                            min: { value: 0, message: 'Giá phải là số không âm' },
                        })}
                        error={!!errors.price}
                        helperText={errors.price?.message}
                    />

                    <TextField
                        label="Năm xuất bản"
                        type="number"
                        fullWidth
                        margin="normal"
                        {...register('first_publish_year', {
                            min: { value: 1000, message: 'Năm >= 1000' },
                            max: { value: currentYear, message: `Không vượt quá ${currentYear}` },
                        })}
                        error={!!errors.first_publish_year}
                        helperText={errors.first_publish_year?.message}
                    />

                    <TextField
                        label="URL ảnh bìa"
                        fullWidth
                        margin="normal"
                        {...register('coverUrl')}
                    />

                    <TextField
                        label="Mô tả"
                        fullWidth
                        multiline
                        rows={3}
                        margin="normal"
                        {...register('description')}
                    />

                    <TextField
                        label="Mã Cover"
                        type="number"
                        fullWidth
                        margin="normal"
                        {...register('cover')}
                    />

                    <TextField
                        label="Open Library ID"
                        fullWidth
                        margin="normal"
                        {...register('openLibraryId')}
                    />

                    <FormControl fullWidth margin="normal">
                        <InputLabel id="source-label">Nguồn</InputLabel>
                        <Select
                            labelId="source-label"
                            defaultValue={initialData.source || 'manual'}
                            {...register('source')}
                        >
                            <MenuItem value="openlibrary">Open Library</MenuItem>
                            <MenuItem value="manual">Thủ công</MenuItem>
                        </Select>
                    </FormControl>
                </form>
            </DialogContent>

            <DialogActions>
                <Button onClick={handleClose}>Hủy</Button>
                <Button type="submit" form="book-form" variant="contained" color="primary">
                    Lưu
                </Button>
            </DialogActions>
        </Dialog>
    );
}
