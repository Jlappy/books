// import React, { useEffect, useState, useMemo } from 'react';
// import type { IUser } from '../../../types/User';
// import type { IOrder, IOrderPopulated } from '../../../types/Order';
// import { Button, FormControl, InputLabel, MenuItem, Paper, Select, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography, Box } from '@mui/material';
// import { Bar, BarChart, Cell, Pie, PieChart, ResponsiveContainer, XAxis, YAxis, Tooltip as RechartsTooltip } from 'recharts';
// import { format } from 'date-fns';
// import { AuthService } from '../../../services/auth.services';
// import orderService from '../../../services/order.services';

// const PIE_CHART_COLORS = ['#00C49F', '#FFBB28'];

// const OrderManager: React.FC = () => {
//     const [users, setUsers] = useState<IUser[]>([]);
//     const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState<string | null>(null);
//     const [orders, setOrders] = useState<IOrder[]>([]);

//     useEffect(() => {
//         const fetchUsers = async () => {
//             try {
//                 const fetchedUsers = await AuthService.getUsersByRole('user');
//                 setUsers(fetchedUsers);
//             } catch (err) {
//                 setError('Lỗi khi tải danh sách người dùng.');
//             } finally {
//                 setLoading(false);
//             }
//         };
//         fetchUsers();
//     }, []);

//     const selectedUser = useMemo(() => {
//         return users.find(u => u._id === selectedUserId) || null;
//     }, [users, selectedUserId]);

//     const onSelectUser = async (userId: string) => {
//         setSelectedUserId(userId);
//         setLoading(true);
//         setError(null);
//         setOrders([]);
//         try {
//             const data: IOrderPopulated[] = await orderService.getOrdersByUserId(userId);
//             const simplifiedOrders: IOrder[] = data.map(order => ({
//                 ...order,
//                 // Sửa lỗi: Đảm bảo status là 'pending' hoặc 'completed'
//                 status: (order.status === 'completed' || order.status === 'pending')
//                     ? order.status
//                     : 'pending',
//                 items: order.items.map(item => ({
//                     ...item,
//                     book: item.book._id
//                 }))
//             }));
//             setOrders(simplifiedOrders);
//         } catch (err: any) {
//             console.error(err);
//             setError('Lỗi khi tải đơn hàng.');
//         } finally {
//             setLoading(false);
//         }
//     };

//     const markAsCompleted = async (orderId: string) => {
//         try {
//             await orderService.updateOrderStatus(orderId, 'completed');
//             const updatedOrders = orders.map(order =>
//                 order._id === orderId ? { ...order, status: 'completed' } : order
//             );
//             setOrders(updatedOrders);
//         } catch (err: any) {
//             console.error('Lỗi khi cập nhật trạng thái đơn hàng:', err);
//             setError('Không thể hoàn tất đơn hàng. Vui lòng thử lại.');
//         }
//     };

//     const chartData = useMemo(() => {
//         const totalByDate = orders.reduce<Record<string, number>>((acc, order) => {
//             const date = format(new Date(order.createdAt), 'dd/MM');
//             acc[date] = (acc[date] || 0) + order.total;
//             return acc;
//         }, {});
//         return Object.keys(totalByDate).map(date => ({
//             date,
//             total: totalByDate[date]
//         }));
//     }, [orders]);

//     const statusData = useMemo(() => {
//         const completedCount = orders.filter(o => o.status === 'completed').length;
//         const pendingCount = orders.filter(o => o.status === 'pending').length;
//         return [
//             { name: 'Hoàn tất', value: completedCount },
//             { name: 'Đang xử lý', value: pendingCount }
//         ];
//     }, [orders]);

//     const markAsCompleted = async (orderId: string) => {
//         try {
//             await orderService.updateOrderStatus(orderId, 'completed');
//             const updatedOrders = orders.map(order =>
//                 order._id === orderId ? { ...order, status: 'completed' } : order
//             );
//             setOrders(updatedOrders);
//         } catch (err: any) {
//             console.error('Lỗi khi cập nhật trạng thái đơn hàng:', err);
//             setError('Không thể hoàn tất đơn hàng. Vui lòng thử lại.');
//         }
//     };

//     const chartData = useMemo(() => {
//         const totalByDate = orders.reduce<Record<string, number>>((acc, order) => {
//             const date = format(new Date(order.createdAt), 'dd/MM');
//             acc[date] = (acc[date] || 0) + order.total;
//             return acc;
//         }, {});
//         return Object.keys(totalByDate).map(date => ({
//             date,
//             total: totalByDate[date]
//         }));
//     }, [orders]);

//     const statusData = useMemo(() => {
//         const completedCount = orders.filter(o => o.status === 'completed').length;
//         const pendingCount = orders.filter(o => o.status === 'pending').length;
//         return [
//             { name: 'Hoàn tất', value: completedCount },
//             { name: 'Đang xử lý', value: pendingCount }
//         ];
//     }, [orders]);

//     const getOrderAndOpen = (order: IOrder) => {
//         alert(`Chi tiết đơn hàng: ${order._id}`);
//     };

//     return (
//         <Box p={3}>
//             <Typography variant="h4" gutterBottom>
//                 Quản lý đơn hàng theo người dùng
//             </Typography>

//             <FormControl fullWidth style={{ marginBottom: '1rem' }}>
//                 <InputLabel id="user-label">Chọn người dùng</InputLabel>
//                 <Select
//                     labelId="user-label"
//                     value={selectedUserId}
//                     label="Chọn người dùng"
//                     onChange={(e) => onSelectUser(e.target.value)}
//                 >
//                     <MenuItem value="">-- Chọn người dùng --</MenuItem>
//                     {users.map(user => (
//                         <MenuItem key={user._id} value={user._id}>
//                             {user.fullName || user.email}
//                         </MenuItem>
//                     ))}
//                 </Select>
//             </FormControl>

//             {loading && <Typography>Đang tải đơn hàng...</Typography>}
//             {error && <Typography color="error">{error}</Typography>}

//             {orders.length > 0 && (
//                 <>
//                     <Box display="flex" flexWrap="wrap" gap={4} my={4}>
//                         <Box flexBasis="48%">
//                             <Typography variant="h6" align="center">Doanh thu theo ngày</Typography>
//                             <ResponsiveContainer width="100%" height={300}>
//                                 <BarChart data={chartData}>
//                                     <XAxis dataKey="date" />
//                                     <YAxis />
//                                     <RechartsTooltip />
//                                     <Bar dataKey="total" fill="#8884d8" name="Tổng tiền" />
//                                 </BarChart>
//                             </ResponsiveContainer>
//                         </Box>

//                         <Box flexBasis="48%">
//                             <Typography variant="h6" align="center">Trạng thái đơn hàng</Typography>
//                             <ResponsiveContainer width="100%" height={300}>
//                                 <PieChart>
//                                     <Pie
//                                         data={statusData}
//                                         dataKey="value"
//                                         nameKey="name"
//                                         outerRadius={100}
//                                         label
//                                     >
//                                         {statusData.map((entry, index) => (
//                                             <Cell key={`cell-${index}`} fill={PIE_CHART_COLORS[index % PIE_CHART_COLORS.length]} />
//                                         ))}
//                                     </Pie>
//                                     <RechartsTooltip />
//                                 </PieChart>
//                             </ResponsiveContainer>
//                         </Box>
//                     </Box>

//                     <TableContainer component={Paper}>
//                         <Table>
//                             <TableHead>
//                                 <TableRow>
//                                     <TableCell>Người dùng</TableCell>
//                                     <TableCell>Tổng tiền</TableCell>
//                                     <TableCell>Trạng thái</TableCell>
//                                     <TableCell>Ngày tạo</TableCell>
//                                     <TableCell>Thao tác</TableCell>
//                                     <TableCell>Chi tiết</TableCell>
//                                 </TableRow>
//                             </TableHead>
//                             <TableBody>
//                                 {orders.map(order => (
//                                     <TableRow key={order._id}>
//                                         <TableCell>{selectedUser?.fullName || selectedUser?.email}</TableCell>
//                                         <TableCell>{order.total.toLocaleString()} ₫</TableCell>
//                                         <TableCell style={{ color: order.status === 'completed' ? 'green' : 'orange' }}>
//                                             {order.status === 'completed' ? 'Hoàn tất' : 'Đang xử lý'}
//                                         </TableCell>
//                                         <TableCell>{format(new Date(order.createdAt), 'dd/MM/yyyy HH:mm')}</TableCell>
//                                         <TableCell>
//                                             {order.status === 'pending' && (
//                                                 <Button variant="contained" onClick={() => markAsCompleted(order._id)}>
//                                                     Hoàn tất
//                                                 </Button>
//                                             )}
//                                         </TableCell>
//                                         <TableCell>
//                                             <Button variant="outlined" onClick={() => getOrderAndOpen(order)}>
//                                                 Chi tiết
//                                             </Button>
//                                         </TableCell>
//                                     </TableRow>
//                                 ))}
//                             </TableBody>
//                         </Table>
//                     </TableContainer>
//                 </>
//             )}
//         </Box>
//     );
// };

// export default OrderManager;