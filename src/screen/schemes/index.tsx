import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  FlatList,
  RefreshControl,
  TextInput,
  StatusBar,
} from 'react-native';
import Container from '../../components/common/container';
import { COLORS, FF, FS } from '../../constants';
import Images from '../../constants/images';
import { SchemeStyles } from './styles';

interface Scheme {
  id: string;
  name: string;
  location: string;
  area: string;
  priceRange: string;
  status: 'active' | 'upcoming' | 'sold';
  imageUrl?: any;
  description?: string;
  builder?: string;
}

const Schemes = (props: any) => {
  const [schemes, setSchemes] = useState<Scheme[]>([]);
  const [filteredSchemes, setFilteredSchemes] = useState<Scheme[]>([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'active' | 'upcoming' | 'sold'>('all');

  // Mock data - Replace with API call
  useEffect(() => {
    fetchSchemes();
  }, []);

  const fetchSchemes = async () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      const mockSchemes: Scheme[] = [
        {
          id: '1',
          name: 'Green Valley Residency',
          location: 'Sector 45, Gurgaon',
          area: 'North Zone',
          priceRange: '₹45L - ₹1.2Cr',
          status: 'active',
          imageUrl: Images.PROJECT,
          description: 'Premium residential project with modern amenities',
          builder: 'ABC Builders',
        },
        {
          id: '2',
          name: 'Royal Gardens',
          location: 'Sector 62, Noida',
          area: 'East Zone',
          priceRange: '₹60L - ₹1.5Cr',
          status: 'active',
          imageUrl: Images.PROJECTS,
          description: 'Luxury apartments with world-class facilities',
          builder: 'XYZ Developers',
        },
        {
          id: '3',
          name: 'Sunset Heights',
          location: 'Sector 15, Faridabad',
          area: 'South Zone',
          priceRange: '₹35L - ₹90L',
          status: 'upcoming',
          imageUrl: Images.PROJECT,
          description: 'Affordable housing with great connectivity',
          builder: 'PQR Constructions',
        },
        {
          id: '4',
          name: 'Elite Towers',
          location: 'Sector 18, Ghaziabad',
          area: 'North Zone',
          priceRange: '₹80L - ₹2Cr',
          status: 'active',
          imageUrl: Images.PROJECTS,
          description: 'High-rise luxury apartments',
          builder: 'DEF Builders',
        },
        {
          id: '5',
          name: 'Harmony Homes',
          location: 'Sector 22, Noida',
          area: 'East Zone',
          priceRange: '₹50L - ₹1.1Cr',
          status: 'sold',
          imageUrl: Images.PROJECT,
          description: 'Family-friendly residential complex',
          builder: 'GHI Developers',
        },
        {
          id: '6',
          name: 'Prestige Villas',
          location: 'Sector 88, Gurgaon',
          area: 'West Zone',
          priceRange: '₹1.5Cr - ₹3Cr',
          status: 'active',
          imageUrl: Images.PROJECTS,
          description: 'Luxury villas with private gardens',
          builder: 'JKL Builders',
        },
      ];
      setSchemes(mockSchemes);
      setFilteredSchemes(mockSchemes);
      setLoading(false);
    }, 1000);
  };

  useEffect(() => {
    filterSchemes();
  }, [searchQuery, selectedFilter, schemes]);

  const filterSchemes = () => {
    let filtered = [...schemes];

    // Filter by status
    if (selectedFilter !== 'all') {
      filtered = filtered.filter((scheme) => scheme.status === selectedFilter);
    }

    // Filter by search query
    if (searchQuery.trim()) {
      filtered = filtered.filter(
        (scheme) =>
          scheme.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          scheme.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
          scheme.area.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredSchemes(filtered);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchSchemes();
    setRefreshing(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return '#10B981';
      case 'upcoming':
        return '#F59E0B';
      case 'sold':
        return '#6B7280';
      default:
        return '#6B7280';
    }
  };

  const getStatusBgColor = (status: string) => {
    switch (status) {
      case 'active':
        return '#D1FAE5';
      case 'upcoming':
        return '#FEF3C7';
      case 'sold':
        return '#F3F4F6';
      default:
        return '#F3F4F6';
    }
  };

  const renderSchemeCard = ({ item }: { item: Scheme }) => (
    <TouchableOpacity
      style={SchemeStyles.card}
      activeOpacity={0.8}
      onPress={() => props.navigation.navigate('SchemeDetail', { schemeId: item.id })}
    >
      <View style={SchemeStyles.imageContainer}>
        <Image source={item.imageUrl || Images.PROJECT} style={SchemeStyles.cardImage} />
        <View
          style={[
            SchemeStyles.statusBadge,
            { backgroundColor: getStatusBgColor(item.status) },
          ]}
        >
          <Text style={[SchemeStyles.statusText, { color: getStatusColor(item.status) }]}>
            {item.status.toUpperCase()}
          </Text>
        </View>
      </View>
      <View style={SchemeStyles.cardContent}>
        <Text style={SchemeStyles.cardTitle}>{item.name}</Text>
        <View style={SchemeStyles.locationRow}>
          <Image source={Images.LOCATION} style={SchemeStyles.locationIcon} />
          <Text style={SchemeStyles.locationText}>{item.location}</Text>
        </View>
        <View style={SchemeStyles.infoRow}>
          <View style={SchemeStyles.infoItem}>
            <Text style={SchemeStyles.infoLabel}>Area</Text>
            <Text style={SchemeStyles.infoValue}>{item.area}</Text>
          </View>
          <View style={SchemeStyles.infoItem}>
            <Text style={SchemeStyles.infoLabel}>Price</Text>
            <Text style={[SchemeStyles.infoValue, { color: COLORS.DARK_BLUE }]}>
              {item.priceRange}
            </Text>
          </View>
        </View>
        {item.builder && (
          <Text style={SchemeStyles.builderText}>By {item.builder}</Text>
        )}
      </View>
    </TouchableOpacity>
  );

  const filterButtons = [
    { key: 'all', label: 'All' },
    { key: 'active', label: 'Active' },
    { key: 'upcoming', label: 'Upcoming' },
    { key: 'sold', label: 'Sold' },
  ];

  return (
    <Container>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <View style={SchemeStyles.container}>
        {/* Header */}
        <View style={SchemeStyles.header}>
          <TouchableOpacity
            onPress={() => props.navigation.goBack()}
            style={SchemeStyles.backButton}
          >
            <Image source={Images.BACK} style={SchemeStyles.backIcon} />
          </TouchableOpacity>
          <Text style={SchemeStyles.headerTitle}>Schemes / Projects</Text>
          <View style={{ width: 24 }} />
        </View>

        {/* Search Bar */}
        <View style={SchemeStyles.searchContainer}>
          <Image source={Images.SEARCH} style={SchemeStyles.searchIcon} />
          <TextInput
            style={SchemeStyles.searchInput}
            placeholder="Search schemes..."
            placeholderTextColor="#9CA3AF"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Filter Buttons */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={SchemeStyles.filterContainer}
          contentContainerStyle={SchemeStyles.filterContent}
        >
          {filterButtons.map((filter) => (
            <TouchableOpacity
              key={filter.key}
              style={[
                SchemeStyles.filterButton,
                selectedFilter === filter.key && SchemeStyles.filterButtonActive,
              ]}
              onPress={() => setSelectedFilter(filter.key as any)}
            >
              <Text
                style={[
                  SchemeStyles.filterText,
                  selectedFilter === filter.key && SchemeStyles.filterTextActive,
                ]}
              >
                {filter.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Schemes List */}
        {loading && filteredSchemes.length === 0 ? (
          <View style={SchemeStyles.loadingContainer}>
            <Text style={SchemeStyles.loadingText}>Loading schemes...</Text>
          </View>
        ) : filteredSchemes.length === 0 ? (
          <View style={SchemeStyles.emptyContainer}>
            <Image source={Images.NO_DATA} style={SchemeStyles.emptyImage} />
            <Text style={SchemeStyles.emptyText}>No schemes found</Text>
          </View>
        ) : (
          <FlatList
            data={filteredSchemes}
            renderItem={renderSchemeCard}
            keyExtractor={(item) => item.id}
            numColumns={2}
            columnWrapperStyle={SchemeStyles.row}
            contentContainerStyle={SchemeStyles.listContent}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>
    </Container>
  );
};

export default Schemes;

