import Button from '@mui/material/Button';

export default function BaseButton({ children, ...props }) {
    return <Button {...props}>{children}</Button>;
}
