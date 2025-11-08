import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  RefreshControl,
  TextInput,
  StatusBar,
} from 'react-native';
import Container from '../../components/common/container';
import { COLORS, FF, FS } from '../../constants';
import Images from '../../constants/images';
import { PlotStyles } from './styles';

interface Plot {
  id: string;
  plotNumber: string;
  area: string; // Area zone (e.g., 'North Zone', 'East Zone')
  size: string; // Plot size (e.g., '1200 sq.ft', '1500 sq.ft')
  location: string;
  price: string;
  status: 'available' | 'booked' | 'sold';
  imageUrl?: any;
  facing?: string;
  corner?: boolean;
}

interface PlotSection {
  title: string;
  data: Plot[];
}

const Plots = (props: any) => {
  const [plots, setPlots] = useState<Plot[]>([]);
  const [groupedPlots, setGroupedPlots] = useState<PlotSection[]>([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArea, setSelectedArea] = useState<string>('all');

  useEffect(() => {
    fetchPlots();
  }, []);

  useEffect(() => {
    groupPlotsByArea();
  }, [plots, searchQuery, selectedArea]);

  const fetchPlots = async () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      const mockPlots: Plot[] = [
        {
          id: '1',
          plotNumber: 'P-101',
          area: 'North Zone',
          size: '1200 sq.ft',
          location: 'Sector 45, Gurgaon',
          price: '₹45L',
          status: 'available',
          imageUrl: Images.LAND,
          facing: 'East',
          corner: false,
        },
        {
          id: '2',
          plotNumber: 'P-102',
          area: 'North Zone',
          size: '1500 sq.ft',
          location: 'Sector 45, Gurgaon',
          price: '₹55L',
          status: 'available',
          imageUrl: Images.LAND,
          facing: 'North',
          corner: true,
        },
        {
          id: '3',
          plotNumber: 'P-201',
          area: 'East Zone',
          size: '1000 sq.ft',
          location: 'Sector 62, Noida',
          price: '₹40L',
          status: 'booked',
          imageUrl: Images.LANDS,
          facing: 'South',
          corner: false,
        },
        {
          id: '4',
          plotNumber: 'P-202',
          area: 'East Zone',
          size: '1800 sq.ft',
          location: 'Sector 62, Noida',
          price: '₹65L',
          status: 'available',
          imageUrl: Images.LAND,
          facing: 'West',
          corner: true,
        },
        {
          id: '5',
          plotNumber: 'P-301',
          area: 'South Zone',
          size: '1400 sq.ft',
          location: 'Sector 15, Faridabad',
          price: '₹50L',
          status: 'available',
          imageUrl: Images.LANDS,
          facing: 'East',
          corner: false,
        },
        {
          id: '6',
          plotNumber: 'P-302',
          area: 'South Zone',
          size: '1600 sq.ft',
          location: 'Sector 15, Faridabad',
          price: '₹58L',
          status: 'sold',
          imageUrl: Images.LAND,
          facing: 'North',
          corner: true,
        },
        {
          id: '7',
          plotNumber: 'P-401',
          area: 'West Zone',
          size: '2000 sq.ft',
          location: 'Sector 88, Gurgaon',
          price: '₹75L',
          status: 'available',
          imageUrl: Images.LANDS,
          facing: 'South',
          corner: true,
        },
        {
          id: '8',
          plotNumber: 'P-402',
          area: 'West Zone',
          size: '1100 sq.ft',
          location: 'Sector 88, Gurgaon',
          price: '₹42L',
          status: 'available',
          imageUrl: Images.LAND,
          facing: 'West',
          corner: false,
        },
        {
          id: '9',
          plotNumber: 'P-103',
          area: 'North Zone',
          size: '1300 sq.ft',
          location: 'Sector 45, Gurgaon',
          price: '₹48L',
          status: 'available',
          imageUrl: Images.LANDS,
          facing: 'East',
          corner: false,
        },
        {
          id: '10',
          plotNumber: 'P-203',
          area: 'East Zone',
          size: '1700 sq.ft',
          location: 'Sector 62, Noida',
          price: '₹62L',
          status: 'booked',
          imageUrl: Images.LAND,
          facing: 'North',
          corner: true,
        },
      ];
      setPlots(mockPlots);
      setLoading(false);
    }, 1000);
  };

  const groupPlotsByArea = () => {
    let filtered = [...plots];

    // Filter by search query
    if (searchQuery.trim()) {
      filtered = filtered.filter(
        (plot) =>
          plot.plotNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
          plot.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
          plot.area.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by selected area
    if (selectedArea !== 'all') {
      filtered = filtered.filter((plot) => plot.area === selectedArea);
    }

    // Group by area
    const grouped: { [key: string]: Plot[] } = {};
    filtered.forEach((plot) => {
      if (!grouped[plot.area]) {
        grouped[plot.area] = [];
      }
      grouped[plot.area].push(plot);
    });

    // Convert to section format
    const sections: PlotSection[] = Object.keys(grouped)
      .sort()
      .map((area) => ({
        title: area,
        data: grouped[area],
      }));

    setGroupedPlots(sections);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchPlots();
    setRefreshing(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available':
        return '#10B981';
      case 'booked':
        return '#F59E0B';
      case 'sold':
        return '#6B7280';
      default:
        return '#6B7280';
    }
  };

  const getStatusBgColor = (status: string) => {
    switch (status) {
      case 'available':
        return '#D1FAE5';
      case 'booked':
        return '#FEF3C7';
      case 'sold':
        return '#F3F4F6';
      default:
        return '#F3F4F6';
    }
  };

  const renderPlotCard = ({ item }: { item: Plot }) => (
    <TouchableOpacity
      style={PlotStyles.card}
      activeOpacity={0.8}
      onPress={() => props.navigation.navigate('PlotDetail', { plotId: item.id })}
    >
      <View style={PlotStyles.imageContainer}>
        <Image source={item.imageUrl || Images.LAND} style={PlotStyles.cardImage} />
        <View
          style={[
            PlotStyles.statusBadge,
            { backgroundColor: getStatusBgColor(item.status) },
          ]}
        >
          <Text style={[PlotStyles.statusText, { color: getStatusColor(item.status) }]}>
            {item.status.toUpperCase()}
          </Text>
        </View>
        {item.corner && (
          <View style={PlotStyles.cornerBadge}>
            <Text style={PlotStyles.cornerText}>CORNER</Text>
          </View>
        )}
      </View>
      <View style={PlotStyles.cardContent}>
        <Text style={PlotStyles.plotNumber}>{item.plotNumber}</Text>
        <View style={PlotStyles.locationRow}>
          <Image source={Images.LOCATION} style={PlotStyles.locationIcon} />
          <Text style={PlotStyles.locationText} numberOfLines={1}>
            {item.location}
          </Text>
        </View>
        <View style={PlotStyles.detailsRow}>
          <View style={PlotStyles.detailItem}>
            <Text style={PlotStyles.detailLabel}>Size</Text>
            <Text style={PlotStyles.detailValue}>{item.size}</Text>
          </View>
          {item.facing && (
            <View style={PlotStyles.detailItem}>
              <Text style={PlotStyles.detailLabel}>Facing</Text>
              <Text style={PlotStyles.detailValue}>{item.facing}</Text>
            </View>
          )}
        </View>
        <View style={PlotStyles.priceRow}>
          <Text style={PlotStyles.priceLabel}>Price</Text>
          <Text style={PlotStyles.priceValue}>{item.price}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderSectionHeader = ({ section }: { section: PlotSection }) => (
    <View style={PlotStyles.sectionHeader}>
      <Text style={PlotStyles.sectionTitle}>{section.title}</Text>
      <Text style={PlotStyles.sectionCount}>({section.data.length} plots)</Text>
    </View>
  );

  // Get unique areas for filter
  const areas = ['all', ...Array.from(new Set(plots.map((p) => p.area)))];

  return (
    <Container>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <View style={PlotStyles.container}>
        {/* Header */}
        <View style={PlotStyles.header}>
          <TouchableOpacity
            onPress={() => props.navigation.goBack()}
            style={PlotStyles.backButton}
          >
            <Image source={Images.BACK} style={PlotStyles.backIcon} />
          </TouchableOpacity>
          <Text style={PlotStyles.headerTitle}>Plots / Inventory</Text>
          <View style={{ width: 24 }} />
        </View>

        {/* Search Bar */}
        <View style={PlotStyles.searchContainer}>
          <Image source={Images.SEARCH} style={PlotStyles.searchIcon} />
          <TextInput
            style={PlotStyles.searchInput}
            placeholder="Search plots..."
            placeholderTextColor="#9CA3AF"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Area Filter */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={PlotStyles.filterContainer}
          contentContainerStyle={PlotStyles.filterContent}
        >
          {areas.map((area) => (
            <TouchableOpacity
              key={area}
              style={[
                PlotStyles.filterButton,
                selectedArea === area && PlotStyles.filterButtonActive,
              ]}
              onPress={() => setSelectedArea(area)}
            >
              <Text
                style={[
                  PlotStyles.filterText,
                  selectedArea === area && PlotStyles.filterTextActive,
                ]}
              >
                {area === 'all' ? 'All Areas' : area}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Plots List */}
        {loading && groupedPlots.length === 0 ? (
          <View style={PlotStyles.loadingContainer}>
            <Text style={PlotStyles.loadingText}>Loading plots...</Text>
          </View>
        ) : groupedPlots.length === 0 ? (
          <View style={PlotStyles.emptyContainer}>
            <Image source={Images.NO_DATA} style={PlotStyles.emptyImage} />
            <Text style={PlotStyles.emptyText}>No plots found</Text>
          </View>
        ) : (
          <ScrollView
            contentContainerStyle={PlotStyles.listContent}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
            showsVerticalScrollIndicator={false}
          >
            {groupedPlots.map((section) => (
              <View key={section.title}>
                {renderSectionHeader({ section })}
                <View style={PlotStyles.plotsGrid}>
                  {section.data.map((item, index) => {
                    if (index % 2 === 0) {
                      const nextItem = section.data[index + 1];
                      return (
                        <View key={item.id} style={PlotStyles.row}>
                          {renderPlotCard({ item })}
                          {nextItem ? (
                            renderPlotCard({ item: nextItem })
                          ) : (
                            <View style={{ width: '48%' }} />
                          )}
                        </View>
                      );
                    }
                    return null;
                  })}
                </View>
              </View>
            ))}
          </ScrollView>
        )}
      </View>
    </Container>
  );
};

export default Plots;

