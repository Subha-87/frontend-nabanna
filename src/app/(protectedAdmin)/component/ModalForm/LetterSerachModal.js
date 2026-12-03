import { Modal, Box, Typography, Button,IconButton,Chip} from "@mui/material";
//import { modStyle } from "./modalStyle";
import { modStyle,headerStyle,iconStyle,resultInfoStyle,tableContainerStyle,footerStyle } from "./CSS/modalStyleNew";
import SearchLetterTable from "../TableFormat/SearchLetterTable";
import { IoClose } from "react-icons/io5";
import { FaRegFolderOpen } from "react-icons/fa";

const LetterSerachModal = ({isModalOn,isModalClose,searchData=[]}) => {
  //console.log(searchData)
   return (
    <Modal
      open={isModalOn}
      onClose={isModalClose}
      closeAfterTransition
    >
      <Box sx={modStyle}>
        {/* Header */}
        <Box sx={headerStyle}>
          <Box display="flex" alignItems="center" gap={1.5}>
            <Box sx={iconStyle}>
              <FaRegFolderOpen size={21} />
            </Box>

            <Box>
              <Typography fontSize="19px" fontWeight={700}>
                Letter Search Results
              </Typography>
              <Typography fontSize="12px" sx={{ opacity: 0.8 }}>
                IT Department · Letter Management System
              </Typography>
            </Box>
          </Box>

          <IconButton
            onClick={isModalClose}
            sx={{
              color: "#fff",
              "&:hover": { bgcolor: "rgba(255,255,255,0.15)" },
            }}
          >
            <IoClose size={24} />
          </IconButton>
        </Box>

        {/* Result Information */}
        <Box sx={resultInfoStyle}>
          <Box>
            <Typography fontWeight={600} fontSize="14px" color="#334155">
              Search Summary
            </Typography>
            <Typography fontSize="12px" color="#64748b">
              Matching records found in the database
            </Typography>
          </Box>

          <Chip
            label={`${searchData.length} Records Found`}
            size="small"
            sx={{
              fontWeight: 700,
              color: "#1565c0",
              bgcolor: "#e3f2fd",
              borderRadius: "7px",
            }}
          />
        </Box>

        {/* Table Content */}
        <Box sx={tableContainerStyle}>
          <SearchLetterTable result={searchData} />
        </Box>

        {/* Footer */}
        <Box sx={footerStyle}>
          <Typography fontSize="11px" color="#64748b">
            NABANNA · IT WORK MANAGEMENT PORTAL
          </Typography>

          <Typography
            fontSize="12px"
            fontWeight={600}
            color="#1565c0"
            sx={{ cursor: "pointer" }}
            onClick={isModalClose}
          >
            Close Window
          </Typography>
        </Box>
      </Box>
    </Modal>
  );
}

export default LetterSerachModal
