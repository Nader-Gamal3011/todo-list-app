    import Button from "@mui/joy/Button";
    import Divider from "@mui/joy/Divider";
    import DialogTitle from "@mui/joy/DialogTitle";
    import DialogContent from "@mui/joy/DialogContent";
    import DialogActions from "@mui/joy/DialogActions";
    import Modal from "@mui/joy/Modal";
    import ModalDialog from "@mui/joy/ModalDialog";

    export default function AlertDialogDelete({ open, handeCloseOperation, onConfirm }) {
    return (
        <Modal open={open}>
        <ModalDialog variant="outlined" role="alertdialog">
            <DialogTitle>تأكيد الحذف</DialogTitle>
            <Divider />
            <DialogContent>
            هل أنت متأكد أنك تريد حذف هذه المهمة؟ هذا الإجراء لا يمكن التراجع عنه.
            </DialogContent>
            <DialogActions>
            <Button
                variant="solid"
                color="danger"
                onClick={() => {
                onConfirm();  
                handeCloseOperation(); 
                }}
            >
                نعم، احذف
            </Button>
            <Button variant="plain" color="neutral" onClick={handeCloseOperation}>
                إلغاء
            </Button>
            </DialogActions>
        </ModalDialog>
        </Modal>
    );
    }
