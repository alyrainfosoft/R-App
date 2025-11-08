import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  TextInput,
  StatusBar,
  FlatList,
  Image,
} from 'react-native';
import Container from '../../components/common/container';
import { COLORS, FF, FS } from '../../constants';
import Images from '../../constants/images';
import { CommissionStyles } from './styles';

interface CommissionTransaction {
  id: string;
  propertyName: string;
  clientName: string;
  amount: number;
  date: string;
  status: 'paid' | 'pending' | 'processing';
  paymentMethod?: string;
  transactionId?: string;
  scheme?: string;
}

const Commission = (props: any) => {
  const [transactions, setTransactions] = useState<CommissionTransaction[]>([]);
  const [filteredTransactions, setFilteredTransactions] = useState<CommissionTransaction[]>([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'paid' | 'pending' | 'processing'>('all');

  // Summary stats
  const [totalEarnings, setTotalEarnings] = useState(0);
  const [paidAmount, setPaidAmount] = useState(0);
  const [pendingAmount, setPendingAmount] = useState(0);

  useEffect(() => {
    fetchCommissionData();
  }, []);

  useEffect(() => {
    filterTransactions();
    calculateSummary();
  }, [searchQuery, selectedFilter, transactions]);

  const fetchCommissionData = async () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      const mockTransactions: CommissionTransaction[] = [
        {
          id: '1',
          propertyName: 'Green Valley Residency - Unit 201',
          clientName: 'Rohan Sharma',
          amount: 85000,
          date: '2025-11-08',
          status: 'paid',
          paymentMethod: 'Bank Transfer',
          transactionId: 'TXN-2025-001',
          scheme: 'Green Valley Residency',
        },
        {
          id: '2',
          propertyName: 'Royal Gardens - Unit 305',
          clientName: 'Priya Singh',
          amount: 120000,
          date: '2025-11-07',
          status: 'paid',
          paymentMethod: 'UPI',
          transactionId: 'TXN-2025-002',
          scheme: 'Royal Gardens',
        },
        {
          id: '3',
          propertyName: 'Sunset Heights - Unit 102',
          clientName: 'Amit Patel',
          amount: 65000,
          date: '2025-11-06',
          status: 'pending',
          scheme: 'Sunset Heights',
        },
        {
          id: '4',
          propertyName: 'Elite Towers - Unit 401',
          clientName: 'Sneha Reddy',
          amount: 150000,
          date: '2025-11-05',
          status: 'processing',
          scheme: 'Elite Towers',
        },
        {
          id: '5',
          propertyName: 'Harmony Homes - Unit 205',
          clientName: 'Vikram Kumar',
          amount: 95000,
          date: '2025-11-04',
          status: 'paid',
          paymentMethod: 'Cheque',
          transactionId: 'TXN-2025-003',
          scheme: 'Harmony Homes',
        },
        {
          id: '6',
          propertyName: 'Prestige Villas - Villa 12',
          clientName: 'Anjali Mehta',
          amount: 250000,
          date: '2025-11-03',
          status: 'paid',
          paymentMethod: 'Bank Transfer',
          transactionId: 'TXN-2025-004',
          scheme: 'Prestige Villas',
        },
        {
          id: '7',
          propertyName: 'Green Valley Residency - Unit 108',
          clientName: 'Rajesh Verma',
          amount: 75000,
          date: '2025-11-02',
          status: 'pending',
          scheme: 'Green Valley Residency',
        },
        {
          id: '8',
          propertyName: 'Royal Gardens - Unit 210',
          clientName: 'Kavita Nair',
          amount: 110000,
          date: '2025-11-01',
          status: 'processing',
          scheme: 'Royal Gardens',
        },
      ];
      setTransactions(mockTransactions);
      setFilteredTransactions(mockTransactions);
      setLoading(false);
    }, 1000);
  };

  const filterTransactions = () => {
    let filtered = [...transactions];

    // Filter by status
    if (selectedFilter !== 'all') {
      filtered = filtered.filter((txn) => txn.status === selectedFilter);
    }

    // Filter by search query
    if (searchQuery.trim()) {
      filtered = filtered.filter(
        (txn) =>
          txn.propertyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          txn.clientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          txn.scheme?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredTransactions(filtered);
  };

  const calculateSummary = () => {
    const paid = transactions
      .filter((txn) => txn.status === 'paid')
      .reduce((sum, txn) => sum + txn.amount, 0);
    const pending = transactions
      .filter((txn) => txn.status === 'pending')
      .reduce((sum, txn) => sum + txn.amount, 0);
    const total = transactions.reduce((sum, txn) => sum + txn.amount, 0);

    setPaidAmount(paid);
    setPendingAmount(pending);
    setTotalEarnings(total);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchCommissionData();
    setRefreshing(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid':
        return '#10B981';
      case 'pending':
        return '#F59E0B';
      case 'processing':
        return '#3B82F6';
      default:
        return '#6B7280';
    }
  };

  const getStatusBgColor = (status: string) => {
    switch (status) {
      case 'paid':
        return '#D1FAE5';
      case 'pending':
        return '#FEF3C7';
      case 'processing':
        return '#DBEAFE';
      default:
        return '#F3F4F6';
    }
  };

  const renderTransactionCard = ({ item }: { item: CommissionTransaction }) => (
    <TouchableOpacity
      style={CommissionStyles.transactionCard}
      activeOpacity={0.8}
      onPress={() => props.navigation.navigate('CommissionDetail', { transactionId: item.id })}
    >
      <View style={CommissionStyles.cardHeader}>
        <View style={CommissionStyles.cardHeaderLeft}>
          <Text style={CommissionStyles.propertyName}>{item.propertyName}</Text>
          <Text style={CommissionStyles.clientName}>{item.clientName}</Text>
        </View>
        <View
          style={[
            CommissionStyles.statusBadge,
            { backgroundColor: getStatusBgColor(item.status) },
          ]}
        >
          <Text style={[CommissionStyles.statusText, { color: getStatusColor(item.status) }]}>
            {item.status.toUpperCase()}
          </Text>
        </View>
      </View>

      <View style={CommissionStyles.cardBody}>
        <View style={CommissionStyles.amountRow}>
          <Text style={CommissionStyles.amountLabel}>Commission</Text>
          <Text style={CommissionStyles.amountValue}>
            ₹{item.amount.toLocaleString('en-IN')}
          </Text>
        </View>

        {item.scheme && (
          <View style={CommissionStyles.infoRow}>
            <Text style={CommissionStyles.infoLabel}>Scheme:</Text>
            <Text style={CommissionStyles.infoValue}>{item.scheme}</Text>
          </View>
        )}

        {item.paymentMethod && (
          <View style={CommissionStyles.infoRow}>
            <Text style={CommissionStyles.infoLabel}>Payment Method:</Text>
            <Text style={CommissionStyles.infoValue}>{item.paymentMethod}</Text>
          </View>
        )}

        {item.transactionId && (
          <View style={CommissionStyles.infoRow}>
            <Text style={CommissionStyles.infoLabel}>Transaction ID:</Text>
            <Text style={[CommissionStyles.infoValue, { fontFamily: FF[600] }]}>
              {item.transactionId}
            </Text>
          </View>
        )}

        <View style={CommissionStyles.dateRow}>
          <Text style={CommissionStyles.dateText}>{item.date}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  const filterButtons = [
    { key: 'all', label: 'All' },
    { key: 'paid', label: 'Paid' },
    { key: 'pending', label: 'Pending' },
    { key: 'processing', label: 'Processing' },
  ];

  return (
    <Container>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <View style={CommissionStyles.container}>
        {/* Header */}
        <View style={CommissionStyles.header}>
          <TouchableOpacity
            onPress={() => props.navigation.goBack()}
            style={CommissionStyles.backButton}
          >
            <Image source={Images.BACK} style={CommissionStyles.backIcon} />
          </TouchableOpacity>
          <Text style={CommissionStyles.headerTitle}>Commission</Text>
          <View style={{ width: 24 }} />
        </View>

        <ScrollView
          style={{ flex: 1 }}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          showsVerticalScrollIndicator={false}
        >
          {/* Summary Cards */}
          <View style={CommissionStyles.summaryContainer}>
            <View style={[CommissionStyles.summaryCard, { backgroundColor: '#10B981' }]}>
              <Text style={CommissionStyles.summaryLabel}>Total Earnings</Text>
              <Text style={CommissionStyles.summaryValue}>
                ₹{totalEarnings.toLocaleString('en-IN')}
              </Text>
            </View>
            <View style={[CommissionStyles.summaryCard, { backgroundColor: '#3B82F6' }]}>
              <Text style={CommissionStyles.summaryLabel}>Paid</Text>
              <Text style={CommissionStyles.summaryValue}>
                ₹{paidAmount.toLocaleString('en-IN')}
              </Text>
            </View>
            <View style={[CommissionStyles.summaryCard, { backgroundColor: '#F59E0B' }]}>
              <Text style={CommissionStyles.summaryLabel}>Pending</Text>
              <Text style={CommissionStyles.summaryValue}>
                ₹{pendingAmount.toLocaleString('en-IN')}
              </Text>
            </View>
          </View>

          {/* Search Bar */}
          <View style={CommissionStyles.searchContainer}>
            <Image source={Images.SEARCH} style={CommissionStyles.searchIcon} />
            <TextInput
              style={CommissionStyles.searchInput}
              placeholder="Search transactions..."
              placeholderTextColor="#9CA3AF"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>

          {/* Filter Buttons */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={CommissionStyles.filterContainer}
            contentContainerStyle={CommissionStyles.filterContent}
          >
            {filterButtons.map((filter) => (
              <TouchableOpacity
                key={filter.key}
                style={[
                  CommissionStyles.filterButton,
                  selectedFilter === filter.key && CommissionStyles.filterButtonActive,
                ]}
                onPress={() => setSelectedFilter(filter.key as any)}
              >
                <Text
                  style={[
                    CommissionStyles.filterText,
                    selectedFilter === filter.key && CommissionStyles.filterTextActive,
                  ]}
                >
                  {filter.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Transactions List */}
          {loading && filteredTransactions.length === 0 ? (
            <View style={CommissionStyles.loadingContainer}>
              <Text style={CommissionStyles.loadingText}>Loading transactions...</Text>
            </View>
          ) : filteredTransactions.length === 0 ? (
            <View style={CommissionStyles.emptyContainer}>
              <Image source={Images.NO_DATA} style={CommissionStyles.emptyImage} />
              <Text style={CommissionStyles.emptyText}>No transactions found</Text>
            </View>
          ) : (
            <View style={CommissionStyles.listContainer}>
              <FlatList
                data={filteredTransactions}
                renderItem={renderTransactionCard}
                keyExtractor={(item) => item.id}
                scrollEnabled={false}
                contentContainerStyle={CommissionStyles.listContent}
              />
            </View>
          )}
        </ScrollView>
      </View>
    </Container>
  );
};

export default Commission;

