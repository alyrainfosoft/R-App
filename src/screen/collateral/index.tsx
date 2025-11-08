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
import { CollateralStyles } from './styles';

interface CollateralItem {
  id: string;
  propertyName: string;
  documentType: string;
  documentNumber: string;
  value: number;
  date: string;
  status: 'active' | 'expired' | 'pending';
  location?: string;
  description?: string;
}

const Collateral = (props: any) => {
  const [collateralItems, setCollateralItems] = useState<CollateralItem[]>([]);
  const [filteredItems, setFilteredItems] = useState<CollateralItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'active' | 'expired' | 'pending'>('all');

  // Summary stats
  const [totalValue, setTotalValue] = useState(0);
  const [activeCount, setActiveCount] = useState(0);
  const [expiredCount, setExpiredCount] = useState(0);

  useEffect(() => {
    fetchCollateralData();
  }, []);

  useEffect(() => {
    filterItems();
    calculateSummary();
  }, [searchQuery, selectedFilter, collateralItems]);

  const fetchCollateralData = async () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      const mockItems: CollateralItem[] = [
        {
          id: '1',
          propertyName: 'Green Valley Residency - Unit 201',
          documentType: 'Property Deed',
          documentNumber: 'DEED-2024-001',
          value: 4000000,
          date: '2024-01-15',
          status: 'active',
          location: 'Sector 62, Noida',
          description: 'Original property deed document',
        },
        {
          id: '2',
          propertyName: 'Royal Gardens - Unit 305',
          documentType: 'Title Certificate',
          documentNumber: 'TITLE-2024-002',
          value: 6500000,
          date: '2024-02-20',
          status: 'active',
          location: 'Sector 48, Gota',
          description: 'Clear title certificate',
        },
        {
          id: '3',
          propertyName: 'Sunset Heights - Unit 102',
          documentType: 'Mortgage Agreement',
          documentNumber: 'MORT-2024-003',
          value: 3200000,
          date: '2023-12-10',
          status: 'expired',
          location: 'Smart City, Bopal',
          description: 'Mortgage agreement document',
        },
        {
          id: '4',
          propertyName: 'Elite Towers - Unit 401',
          documentType: 'Property Deed',
          documentNumber: 'DEED-2024-004',
          value: 7500000,
          date: '2024-03-05',
          status: 'pending',
          location: 'Royal County, Ghuma',
          description: 'Property deed under verification',
        },
        {
          id: '5',
          propertyName: 'Harmony Homes - Unit 205',
          documentType: 'Title Certificate',
          documentNumber: 'TITLE-2024-005',
          value: 4800000,
          date: '2024-01-28',
          status: 'active',
          location: 'Iconic Appartments, Navrangpura',
          description: 'Valid title certificate',
        },
        {
          id: '6',
          propertyName: 'Prestige Villas - Villa 12',
          documentType: 'Property Deed',
          documentNumber: 'DEED-2024-006',
          value: 12500000,
          date: '2024-04-12',
          status: 'active',
          location: 'Vaishnodevi',
          description: 'Premium property deed',
        },
        {
          id: '7',
          propertyName: 'Green Valley Residency - Unit 108',
          documentType: 'Mortgage Agreement',
          documentNumber: 'MORT-2023-007',
          value: 3800000,
          date: '2023-11-20',
          status: 'expired',
          location: 'Sector 62, Noida',
          description: 'Expired mortgage agreement',
        },
        {
          id: '8',
          propertyName: 'Royal Gardens - Unit 210',
          documentType: 'Title Certificate',
          documentNumber: 'TITLE-2024-008',
          value: 5500000,
          date: '2024-02-15',
          status: 'pending',
          location: 'Sector 48, Gota',
          description: 'Title certificate pending approval',
        },
      ];
      setCollateralItems(mockItems);
      setFilteredItems(mockItems);
      setLoading(false);
    }, 1000);
  };

  const filterItems = () => {
    let filtered = [...collateralItems];

    // Filter by status
    if (selectedFilter !== 'all') {
      filtered = filtered.filter((item) => item.status === selectedFilter);
    }

    // Filter by search query
    if (searchQuery.trim()) {
      filtered = filtered.filter(
        (item) =>
          item.propertyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.documentType.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.documentNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.location?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredItems(filtered);
  };

  const calculateSummary = () => {
    const active = collateralItems.filter((item) => item.status === 'active');
    const expired = collateralItems.filter((item) => item.status === 'expired');
    const total = collateralItems.reduce((sum, item) => sum + item.value, 0);

    setActiveCount(active.length);
    setExpiredCount(expired.length);
    setTotalValue(total);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchCollateralData();
    setRefreshing(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return '#10B981';
      case 'expired':
        return '#EF4444';
      case 'pending':
        return '#F59E0B';
      default:
        return '#6B7280';
    }
  };

  const getStatusBgColor = (status: string) => {
    switch (status) {
      case 'active':
        return '#D1FAE5';
      case 'expired':
        return '#FEE2E2';
      case 'pending':
        return '#FEF3C7';
      default:
        return '#F3F4F6';
    }
  };

  const renderCollateralCard = ({ item }: { item: CollateralItem }) => (
    <TouchableOpacity
      style={CollateralStyles.card}
      activeOpacity={0.8}
      onPress={() => props.navigation.navigate('CollateralDetail', { itemId: item.id })}
    >
      <View style={CollateralStyles.cardHeader}>
        <View style={CollateralStyles.cardHeaderLeft}>
          <Text style={CollateralStyles.propertyName}>{item.propertyName}</Text>
          <Text style={CollateralStyles.documentType}>{item.documentType}</Text>
        </View>
        <View
          style={[
            CollateralStyles.statusBadge,
            { backgroundColor: getStatusBgColor(item.status) },
          ]}
        >
          <Text style={[CollateralStyles.statusText, { color: getStatusColor(item.status) }]}>
            {item.status.toUpperCase()}
          </Text>
        </View>
      </View>

      <View style={CollateralStyles.cardBody}>
        <View style={CollateralStyles.valueRow}>
          <Text style={CollateralStyles.valueLabel}>Value</Text>
          <Text style={CollateralStyles.valueAmount}>
            ₹{item.value.toLocaleString('en-IN')}
          </Text>
        </View>

        <View style={CollateralStyles.infoRow}>
          <Text style={CollateralStyles.infoLabel}>Document No:</Text>
          <Text style={[CollateralStyles.infoValue, { fontFamily: FF[600] }]}>
            {item.documentNumber}
          </Text>
        </View>

        {item.location && (
          <View style={CollateralStyles.infoRow}>
            <Text style={CollateralStyles.infoLabel}>Location:</Text>
            <Text style={CollateralStyles.infoValue}>{item.location}</Text>
          </View>
        )}

        {item.description && (
          <View style={CollateralStyles.infoRow}>
            <Text style={CollateralStyles.infoLabel}>Description:</Text>
            <Text style={CollateralStyles.infoValue} numberOfLines={2}>
              {item.description}
            </Text>
          </View>
        )}

        <View style={CollateralStyles.dateRow}>
          <Text style={CollateralStyles.dateText}>Date: {item.date}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  const filterButtons = [
    { key: 'all', label: 'All' },
    { key: 'active', label: 'Active' },
    { key: 'expired', label: 'Expired' },
    { key: 'pending', label: 'Pending' },
  ];

  return (
    <Container>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <View style={CollateralStyles.container}>
        {/* Header */}
        <View style={CollateralStyles.header}>
          <TouchableOpacity
            onPress={() => props.navigation.goBack()}
            style={CollateralStyles.backButton}
          >
            <Image source={Images.BACK} style={CollateralStyles.backIcon} />
          </TouchableOpacity>
          <Text style={CollateralStyles.headerTitle}>Collateral</Text>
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
          <View style={CollateralStyles.summaryContainer}>
            <View style={[CollateralStyles.summaryCard, { backgroundColor: '#3B82F6' }]}>
              <Text style={CollateralStyles.summaryLabel}>Total Value</Text>
              <Text style={CollateralStyles.summaryValue}>
                ₹{totalValue.toLocaleString('en-IN')}
              </Text>
            </View>
            <View style={[CollateralStyles.summaryCard, { backgroundColor: '#10B981' }]}>
              <Text style={CollateralStyles.summaryLabel}>Active</Text>
              <Text style={CollateralStyles.summaryValue}>{activeCount}</Text>
            </View>
            <View style={[CollateralStyles.summaryCard, { backgroundColor: '#EF4444' }]}>
              <Text style={CollateralStyles.summaryLabel}>Expired</Text>
              <Text style={CollateralStyles.summaryValue}>{expiredCount}</Text>
            </View>
          </View>

          {/* Search Bar */}
          <View style={CollateralStyles.searchContainer}>
            <Image source={Images.SEARCH} style={CollateralStyles.searchIcon} />
            <TextInput
              style={CollateralStyles.searchInput}
              placeholder="Search collateral..."
              placeholderTextColor="#9CA3AF"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>

          {/* Filter Buttons */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={CollateralStyles.filterContainer}
            contentContainerStyle={CollateralStyles.filterContent}
          >
            {filterButtons.map((filter) => (
              <TouchableOpacity
                key={filter.key}
                style={[
                  CollateralStyles.filterButton,
                  selectedFilter === filter.key && CollateralStyles.filterButtonActive,
                ]}
                onPress={() => setSelectedFilter(filter.key as any)}
              >
                <Text
                  style={[
                    CollateralStyles.filterText,
                    selectedFilter === filter.key && CollateralStyles.filterTextActive,
                  ]}
                >
                  {filter.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Collateral List */}
          {loading && filteredItems.length === 0 ? (
            <View style={CollateralStyles.loadingContainer}>
              <Text style={CollateralStyles.loadingText}>Loading collateral...</Text>
            </View>
          ) : filteredItems.length === 0 ? (
            <View style={CollateralStyles.emptyContainer}>
              <Image source={Images.NO_DATA} style={CollateralStyles.emptyImage} />
              <Text style={CollateralStyles.emptyText}>No collateral found</Text>
            </View>
          ) : (
            <View style={CollateralStyles.listContainer}>
              <FlatList
                data={filteredItems}
                renderItem={renderCollateralCard}
                keyExtractor={(item) => item.id}
                scrollEnabled={false}
                contentContainerStyle={CollateralStyles.listContent}
              />
            </View>
          )}
        </ScrollView>
      </View>
    </Container>
  );
};

export default Collateral;

