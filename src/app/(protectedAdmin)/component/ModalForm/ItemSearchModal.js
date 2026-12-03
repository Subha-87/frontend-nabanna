import {
  Modal,
  Box,
  Typography,
  Button,
  Chip,
  IconButton,
} from "@mui/material";
import { modStyle, modStyleSearch } from "./modalStyle";
import { IoClose } from "react-icons/io5";
import { MdInventory2 } from "react-icons/md";
import SearchItemTable from "../TableFormat/SearchItemTable";

const ItemSearchModal = ({ isModalOn, isModalClose, result = [] }) => {
  //console.log(result)
  return (
    <Modal open={isModalOn} onClose={isModalClose} closeAfterTransition>
      <Box sx={modStyle}>
        {/* Header */}
        <Box
          sx={{
            background: "linear-gradient(120deg, #0d47a1, #1976d2, #42a5f5)",
            color: "#fff",
            px: 3,
            py: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexShrink: 0,
          }}
        >
          <Box display="flex" alignItems="center" gap={1.5}>
            <Box
              sx={{
                width: 44,
                height: 44,
                borderRadius: "10px",
                bgcolor: "rgba(255,255,255,0.18)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <MdInventory2 size={25} />
            </Box>

            <Box>
              <Typography fontSize="19px" fontWeight={700}>
                IT Inventory Search Results
              </Typography>

              <Typography fontSize="12px" sx={{ opacity: 0.85 }}>
                NABANNA · IT Asset Management System
              </Typography>
            </Box>
          </Box>

          <IconButton
            onClick={isModalClose}
            sx={{
              color: "#fff",
              "&:hover": {
                bgcolor: "rgba(255,255,255,0.16)",
              },
            }}
          >
            <IoClose size={25} />
          </IconButton>
        </Box>

        {/* Search Summary */}
        <Box
          sx={{
            px: 3,
            py: 1.8,
            bgcolor: "#f8fafc",
            borderBottom: "1px solid #e2e8f0",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexShrink: 0,
          }}
        >
          <Box>
            <Typography fontWeight={700} fontSize="14px" color="#334155">
              Inventory Records
            </Typography>

            <Typography fontSize="12px" color="#64748b">
              Matching equipment and challan details
            </Typography>
          </Box>

          <Chip
            label={`${result.length} Challans Found`}
            size="small"
            sx={{
              bgcolor: "#e3f2fd",
              color: "#1565c0",
              fontWeight: 700,
              borderRadius: "7px",
            }}
          />
        </Box>

        {/* Table Section */}
        <Box
          sx={{
            flex: 1,
            minHeight: 0,
            overflow: "auto",
            p: 2,
            bgcolor: "#fff",

            "&::-webkit-scrollbar": {
              width: "7px",
              height: "7px",
            },

            "&::-webkit-scrollbar-thumb": {
              bgcolor: "#cbd5e1",
              borderRadius: "10px",
            },
          }}
        >
          {result.length > 0 ? (
            <SearchItemTable
              data={result}
              modalOff={isModalClose}
              modalOffAfterEdit={isModalClose}
            />
          ) : (
            <Box
              sx={{
                py: 8,
                textAlign: "center",
                color: "#64748b",
              }}
            >
              <MdInventory2 size={45} color="#94a3b8" />

              <Typography fontWeight={600} mt={1}>
                No Inventory Records Found
              </Typography>

              <Typography fontSize="13px">
                Try searching with another item or challan number.
              </Typography>
            </Box>
          )}
        </Box>

        {/* Footer */}
        <Box
          sx={{
            px: 3,
            py: 1.5,
            bgcolor: "#f8fafc",
            borderTop: "1px solid #e2e8f0",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexShrink: 0,
          }}
        >
          <Typography fontSize="11px" color="#64748b" fontWeight={600}>
            NABANNA · IT INVENTORY MANAGEMENT
          </Typography>

          <Typography
            fontSize="12px"
            color="#1565c0"
            fontWeight={700}
            onClick={isModalClose}
            sx={{ cursor: "pointer" }}
          >
            Close Window
          </Typography>
        </Box>
      </Box>
    </Modal>
  );
};

export default ItemSearchModal;
