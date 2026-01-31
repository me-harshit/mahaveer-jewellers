// import React, { useState, useEffect } from "react";
// import "../style/home.css";
// import "../style/widget.css";
// import "../style/stockitemform.css";
// import Sidebar from "../components/Sidebar";
// import Header from "../components/Header";
// import Button from "@mui/material/Button";
// import DeleteIcon from "@mui/icons-material/Delete";
// import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Paper,
//   TablePagination,
// } from "@mui/material";
// import axiosInstance from "../axios_helper/axiosInstance";
// import ImageModal from "../components/ImageModal";

// const StockItemForm = ({ categoryName }) => {
//   const [formData, setFormData] = useState({
//     code: "",
//     less: "",
//     nw: "",
//     gw: "",
//     pcs: "",
//     shop: 1,
//     category: "",
//     image: null,
//     kundan: "",
//     moti: "",
//     po: "",
//   });
//   const [stockItems, setStockItems] = useState([]);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [page, setPage] = useState(0);
//   const [rowsPerPage, setRowsPerPage] = useState(10);
//   const [open, setOpen] = useState(false);
//   const [selectedImage, setSelectedImage] = useState(null);
//   const [imageError, setImageError] = useState(false);

//   useEffect(() => {
//     fetchCategory();
//   }, [categoryName]);

//   useEffect(() => {
//     if (formData.category) {
//       fetchStockItems();
//     }
//   }, [formData.category, formData.shop]);

//   const fetchCategory = () => {
//     axiosInstance
//       .get(`/categories/?name=${categoryName}`)
//       .then((response) => {
//         if (response.data.length > 0) {
//           setFormData((prevState) => ({
//             ...prevState,
//             category: response.data[0].id,
//           }));
//         } else {
//           console.error("Category not found");
//         }
//       })
//       .catch((error) => {
//         console.error("Error fetching category:", error);
//       });
//   };

//   const fetchStockItems = () => {
//     axiosInstance
//       .get(`/stock-items/?shop=${formData.shop}&category=${formData.category}`)
//       .then((response) => {
//         console.log('Stock Items Response:', response.data); // Log API response
//         setStockItems(response.data);
//       })
//       .catch((error) => {
//         console.error("Error fetching stock items:", error);
//       });
//   };

//   const handleChange = (e) => {
//     if (e.target.name === "image") {
//       setFormData({
//         ...formData,
//         [e.target.name]: e.target.files[0],
//       });
//     } else {
//       setFormData({
//         ...formData,
//         [e.target.name]: e.target.value,
//       });
//     }
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     const dataToSend = new FormData();
//     Object.keys(formData).forEach((key) => {
//       dataToSend.append(key, formData[key]);
//     });

//     axiosInstance
//       .post("/stock-items/", dataToSend)
//       .then((response) => {
//         console.log("Stock item added:", response.data);
//         fetchStockItems();
//         setFormData({
//           code: "",
//           less: "",
//           nw: "",
//           gw: "",
//           pcs: "",
//           shop: 1,
//           category: formData.category,
//           image: null,
//           kundan: "",
//           moti: "",
//           po: "",
//         });
//       })
//       .catch((error) => {
//         console.error("Error adding stock item:", error);
//       });
//   };

//   const handleDeleteStockItem = (id) => {
//     axiosInstance
//       .delete(`/stock-items/${id}/`)
//       .then(() => {
//         console.log(`Stock item with id ${id} deleted`);
//         setStockItems(stockItems.filter((item) => item.id !== id));
//       })
//       .catch((error) => {
//         console.error("Error deleting stock item:", error.response ? error.response.data : error.message);
//       });
//   };

//   const handleSearchChange = (e) => {
//     setSearchQuery(e.target.value);
//   };

//   const filteredStockItems = stockItems.filter(
//     (item) =>
//       item.code.toLowerCase().includes(searchQuery.toLowerCase())
//   );

//   const handleChangePage = (event, newPage) => {
//     setPage(newPage);
//   };

//   const handleChangeRowsPerPage = (event) => {
//     setRowsPerPage(parseInt(event.target.value, 10));
//     setPage(0);
//   };

//   const handleOpen = (imageUrl) => {
//     setSelectedImage(imageUrl);
//     setOpen(true);
//   };

//   const handleClose = () => {
//     setOpen(false);
//     setSelectedImage(null);
//   };

//   const handleImageError = () => {
//     setImageError(true);
//   };

//   return (
//     <>
//       <div className="home">
//         <Sidebar />
//         <div className="home-container">
//           <Header />
//           <div className="stockitemform-container">
//             <div className="name_search">
//               <h2>Category: {categoryName}</h2>
//               <div className="search-bar">
//                 <input
//                   type="text"
//                   placeholder="Search..."
//                   value={searchQuery}
//                   onChange={handleSearchChange}
//                 />
//                 <SearchOutlinedIcon />
//               </div>
//             </div>
//             <div className="label_input_form">
//               <form onSubmit={handleSubmit}>
//                 <label>
//                   Code:
//                   <input
//                     type="text"
//                     name="code"
//                     value={formData.code}
//                     onChange={handleChange}
//                     style={{ textTransform: "uppercase" }}
//                   />
//                 </label>
//                 <label>
//                   Less:
//                   <input
//                     type="number"
//                     name="less"
//                     value={formData.less}
//                     onChange={handleChange}
//                   />
//                 </label>
//                 <label>
//                   NW:
//                   <input
//                     type="number"
//                     name="nw"
//                     value={formData.nw}
//                     onChange={handleChange}
//                   />
//                 </label>
//                 <label>
//                   GW:
//                   <input
//                     type="number"
//                     name="gw"
//                     value={formData.gw}
//                     onChange={handleChange}
//                   />
//                 </label>
//                 <label>
//                   PCS:
//                   <input
//                     type="number"
//                     name="pcs"
//                     value={formData.pcs}
//                     onChange={handleChange}
//                   />
//                 </label>
//                 <label>
//                   Kudn:
//                   <input
//                     type="text"
//                     name="kundan"
//                     value={formData.kundan}
//                     onChange={handleChange}
//                   />
//                 </label>
//                 <label>
//                   Moti:
//                   <input
//                     type="text"
//                     name="moti"
//                     value={formData.moti}
//                     onChange={handleChange}
//                   />
//                 </label>
//                 <label>
//                   PO:
//                   <input
//                     type="text"
//                     name="po"
//                     value={formData.po}
//                     onChange={handleChange}
//                   />
//                 </label>
//                 <label>
//                   Image:
//                   <input
//                     type="file"
//                     name="image"
//                     onChange={handleChange}
//                     style={{ width: "100px", border: "none" }}
//                   />
//                 </label>
//                 <Button className="add_item" type="submit" variant="contained">
//                   Add Item
//                 </Button>
//               </form>
//             </div>
//             <div className="table_item">
//               <TableContainer component={Paper}>
//                 <Table>
//                   <TableHead>
//                     <TableRow>
//                       <TableCell align="left">No</TableCell>
//                       <TableCell align="center">Code</TableCell>
//                       <TableCell align="center">Less</TableCell>
//                       <TableCell align="center">NW</TableCell>
//                       <TableCell align="center">GW</TableCell>
//                       <TableCell align="center">PCS</TableCell>
//                       <TableCell align="center">Kundan</TableCell>
//                       <TableCell align="center">Moti</TableCell>
//                       <TableCell align="center">PO</TableCell>
//                       <TableCell align="center">Image</TableCell>
//                       <TableCell align="center">Actions</TableCell>
//                     </TableRow>
//                   </TableHead>
//                   <TableBody>
//                     {filteredStockItems
//                       .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
//                       .map((item, index) => (
//                         <TableRow key={item.id}>
//                           <TableCell component="th" scope="row">
//                             {index + 1 + page * rowsPerPage}
//                           </TableCell>
//                           <TableCell align="center">{item.code}</TableCell>
//                           <TableCell align="center">{item.less}</TableCell>
//                           <TableCell align="center">{item.nw}</TableCell>
//                           <TableCell align="center">{item.gw}</TableCell>
//                           <TableCell align="center">{item.pcs}</TableCell>
//                           <TableCell align="center">{item.kundan}</TableCell>
//                           <TableCell align="center">{item.moti}</TableCell>
//                           <TableCell align="center">{item.po}</TableCell>
//                           <TableCell align="center">
//                             {item.image && (
//                               <img
//                                 src={item.image}
//                                 alt="Stock Item"
//                                 width="50"
//                                 height="50"
//                                 style={{ cursor: "pointer", borderRadius: "50%" }}
//                                 onClick={() => handleOpen(item.image)}
//                                 onError={handleImageError}
//                               />
//                             )}
//                           </TableCell>
//                           <TableCell align="center">
//                             <Button onClick={() => handleDeleteStockItem(item.id)}>
//                               <DeleteIcon style={{ fontSize: 20, color: "#7451f8" }} />
//                             </Button>
//                           </TableCell>
//                         </TableRow>
//                       ))}
//                   </TableBody>
//                 </Table>
//                 <TablePagination
//                   rowsPerPageOptions={[10]}
//                   component="div"
//                   count={filteredStockItems.length}
//                   rowsPerPage={rowsPerPage}
//                   page={page}
//                   onPageChange={handleChangePage}
//                   onRowsPerPageChange={handleChangeRowsPerPage}
//                 />
//               </TableContainer>
//               <ImageModal
//                 open={open}
//                 handleClose={handleClose}
//                 imageUrl={selectedImage}
//               />
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default StockItemForm;
