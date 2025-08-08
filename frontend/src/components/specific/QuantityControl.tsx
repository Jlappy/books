import { IconButton, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';

interface QuantityControlProps {
    quantity: number;
    onChange: (newQuantity: number) => void;
}

export default function QuantityControl({ quantity, onChange }: QuantityControlProps) {
    const increase = () => onChange(quantity + 1);
    const decrease = () => quantity > 1 && onChange(quantity - 1);

    return (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <IconButton size="small" onClick={decrease}><RemoveIcon /></IconButton>
            <Typography>{quantity}</Typography>
            <IconButton size="small" onClick={increase}><AddIcon /></IconButton>
        </div>
    );
}
