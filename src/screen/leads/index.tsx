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
import { LeadStyles } from './styles';

interface Lead {
  id: string;
  clientName: string;
  phone: string;
  email?: string;
  budget: string;
  status: 'new' | 'follow-up' | 'site-visit' | 'negotiation' | 'closed' | 'lost';
  date: string;
  propertyInterest?: string;
  notes?: string;
  source?: string;
}

const Leads = (props: any) => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [filteredLeads, setFilteredLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<
    'all' | 'new' | 'follow-up' | 'site-visit' | 'negotiation' | 'closed' | 'lost'
  >('all');

  useEffect(() => {
    fetchLeads();
  }, []);

  useEffect(() => {
    filterLeads();
  }, [searchQuery, selectedFilter, leads]);

  const fetchLeads = async () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      const mockLeads: Lead[] = [
        {
          id: '1',
          clientName: 'Rohan Sharma',
          phone: '+91 98765 43210',
          email: 'rohan.sharma@email.com',
          budget: '₹50L',
          status: 'new',
          date: '2025-11-08',
          propertyInterest: '2BHK Apartment',
          source: 'Website',
        },
        {
          id: '2',
          clientName: 'Priya Singh',
          phone: '+91 98765 43211',
          email: 'priya.singh@email.com',
          budget: '₹1.2Cr',
          status: 'follow-up',
          date: '2025-11-07',
          propertyInterest: '3BHK Apartment',
          source: 'Referral',
        },
        {
          id: '3',
          clientName: 'Amit Patel',
          phone: '+91 98765 43212',
          email: 'amit.patel@email.com',
          budget: '₹80L',
          status: 'site-visit',
          date: '2025-11-07',
          propertyInterest: 'Villa',
          source: 'Walk-in',
        },
        {
          id: '4',
          clientName: 'Sneha Reddy',
          phone: '+91 98765 43213',
          email: 'sneha.reddy@email.com',
          budget: '₹75L',
          status: 'new',
          date: '2025-11-06',
          propertyInterest: '2BHK Apartment',
          source: 'Website',
        },
        {
          id: '5',
          clientName: 'Vikram Kumar',
          phone: '+91 98765 43214',
          email: 'vikram.kumar@email.com',
          budget: '₹1.5Cr',
          status: 'negotiation',
          date: '2025-11-05',
          propertyInterest: '4BHK Apartment',
          source: 'Referral',
        },
        {
          id: '6',
          clientName: 'Anjali Mehta',
          phone: '+91 98765 43215',
          email: 'anjali.mehta@email.com',
          budget: '₹2Cr',
          status: 'closed',
          date: '2025-11-04',
          propertyInterest: 'Villa',
          source: 'Website',
        },
        {
          id: '7',
          clientName: 'Rajesh Verma',
          phone: '+91 98765 43216',
          email: 'rajesh.verma@email.com',
          budget: '₹60L',
          status: 'follow-up',
          date: '2025-11-03',
          propertyInterest: '2BHK Apartment',
          source: 'Walk-in',
        },
        {
          id: '8',
          clientName: 'Kavita Nair',
          phone: '+91 98765 43217',
          email: 'kavita.nair@email.com',
          budget: '₹90L',
          status: 'site-visit',
          date: '2025-11-02',
          propertyInterest: '3BHK Apartment',
          source: 'Referral',
        },
        {
          id: '9',
          clientName: 'Mohit Agarwal',
          phone: '+91 98765 43218',
          email: 'mohit.agarwal@email.com',
          budget: '₹1Cr',
          status: 'lost',
          date: '2025-11-01',
          propertyInterest: '3BHK Apartment',
          source: 'Website',
        },
        {
          id: '10',
          clientName: 'Deepika Shah',
          phone: '+91 98765 43219',
          email: 'deepika.shah@email.com',
          budget: '₹1.8Cr',
          status: 'closed',
          date: '2025-10-30',
          propertyInterest: 'Villa',
          source: 'Referral',
        },
      ];
      setLeads(mockLeads);
      setFilteredLeads(mockLeads);
      setLoading(false);
    }, 1000);
  };

  const filterLeads = () => {
    let filtered = [...leads];

    // Filter by status
    if (selectedFilter !== 'all') {
      filtered = filtered.filter((lead) => lead.status === selectedFilter);
    }

    // Filter by search query
    if (searchQuery.trim()) {
      filtered = filtered.filter(
        (lead) =>
          lead.clientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          lead.phone.includes(searchQuery) ||
          lead.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          lead.propertyInterest?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredLeads(filtered);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchLeads();
    setRefreshing(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'new':
        return '#3B82F6';
      case 'follow-up':
        return '#F59E0B';
      case 'site-visit':
        return '#10B981';
      case 'negotiation':
        return '#8B5CF6';
      case 'closed':
        return '#10B981';
      case 'lost':
        return '#EF4444';
      default:
        return '#6B7280';
    }
  };

  const getStatusBgColor = (status: string) => {
    switch (status) {
      case 'new':
        return '#DBEAFE';
      case 'follow-up':
        return '#FEF3C7';
      case 'site-visit':
        return '#D1FAE5';
      case 'negotiation':
        return '#EDE9FE';
      case 'closed':
        return '#D1FAE5';
      case 'lost':
        return '#FEE2E2';
      default:
        return '#F3F4F6';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'new':
        return 'New';
      case 'follow-up':
        return 'Follow-up';
      case 'site-visit':
        return 'Site Visit';
      case 'negotiation':
        return 'Negotiation';
      case 'closed':
        return 'Closed';
      case 'lost':
        return 'Lost';
      default:
        return status;
    }
  };

  const renderLeadCard = ({ item }: { item: Lead }) => (
    <TouchableOpacity
      style={LeadStyles.leadCard}
      activeOpacity={0.8}
      onPress={() => props.navigation.navigate('LeadDetail', { leadId: item.id })}
    >
      <View style={LeadStyles.cardHeader}>
        <View style={LeadStyles.cardHeaderLeft}>
          <Text style={LeadStyles.clientName}>{item.clientName}</Text>
          <Text style={LeadStyles.phoneText}>{item.phone}</Text>
        </View>
        <View
          style={[
            LeadStyles.statusBadge,
            { backgroundColor: getStatusBgColor(item.status) },
          ]}
        >
          <Text style={[LeadStyles.statusText, { color: getStatusColor(item.status) }]}>
            {getStatusLabel(item.status)}
          </Text>
        </View>
      </View>

      <View style={LeadStyles.cardBody}>
        <View style={LeadStyles.infoRow}>
          <View style={LeadStyles.infoItem}>
            <Text style={LeadStyles.infoLabel}>Budget</Text>
            <Text style={LeadStyles.infoValue}>{item.budget}</Text>
          </View>
          {item.propertyInterest && (
            <View style={LeadStyles.infoItem}>
              <Text style={LeadStyles.infoLabel}>Interest</Text>
              <Text style={LeadStyles.infoValue} numberOfLines={1}>
                {item.propertyInterest}
              </Text>
            </View>
          )}
        </View>

        {item.source && (
          <View style={LeadStyles.sourceRow}>
            <Text style={LeadStyles.sourceLabel}>Source:</Text>
            <Text style={LeadStyles.sourceValue}>{item.source}</Text>
          </View>
        )}

        <View style={LeadStyles.dateRow}>
          <Text style={LeadStyles.dateText}>{item.date}</Text>
          <TouchableOpacity
            style={LeadStyles.callButton}
            onPress={() => {
              // Handle call action
            }}
          >
            <Image source={Images.CALL} style={LeadStyles.callIcon} />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );

  const filterButtons = [
    { key: 'all', label: 'All' },
    { key: 'new', label: 'New' },
    { key: 'follow-up', label: 'Follow-up' },
    { key: 'site-visit', label: 'Site Visit' },
    { key: 'negotiation', label: 'Negotiation' },
    { key: 'closed', label: 'Closed' },
  ];

  return (
    <Container>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <View style={LeadStyles.container}>
        {/* Header */}
        <View style={LeadStyles.header}>
          <TouchableOpacity
            onPress={() => props.navigation.goBack()}
            style={LeadStyles.backButton}
          >
            <Image source={Images.BACK} style={LeadStyles.backIcon} />
          </TouchableOpacity>
          <Text style={LeadStyles.headerTitle}>Leads</Text>
          <TouchableOpacity
            onPress={() => props.navigation.navigate('AddLead')}
            style={LeadStyles.addButton}
          >
            <Image source={Images.PLUS} style={LeadStyles.addIcon} />
          </TouchableOpacity>
        </View>

        <ScrollView
          style={{ flex: 1 }}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          showsVerticalScrollIndicator={false}
        >
          {/* Search Bar */}
          <View style={LeadStyles.searchContainer}>
            <Image source={Images.SEARCH} style={LeadStyles.searchIcon} />
            <TextInput
              style={LeadStyles.searchInput}
              placeholder="Search leads..."
              placeholderTextColor="#9CA3AF"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>

          {/* Filter Buttons */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={LeadStyles.filterContainer}
            contentContainerStyle={LeadStyles.filterContent}
          >
            {filterButtons.map((filter) => (
              <TouchableOpacity
                key={filter.key}
                style={[
                  LeadStyles.filterButton,
                  selectedFilter === filter.key && LeadStyles.filterButtonActive,
                ]}
                onPress={() => setSelectedFilter(filter.key as any)}
              >
                <Text
                  style={[
                    LeadStyles.filterText,
                    selectedFilter === filter.key && LeadStyles.filterTextActive,
                  ]}
                >
                  {filter.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Leads List */}
          {loading && filteredLeads.length === 0 ? (
            <View style={LeadStyles.loadingContainer}>
              <Text style={LeadStyles.loadingText}>Loading leads...</Text>
            </View>
          ) : filteredLeads.length === 0 ? (
            <View style={LeadStyles.emptyContainer}>
              <Image source={Images.NO_DATA} style={LeadStyles.emptyImage} />
              <Text style={LeadStyles.emptyText}>No leads found</Text>
            </View>
          ) : (
            <View style={LeadStyles.listContainer}>
              <FlatList
                data={filteredLeads}
                renderItem={renderLeadCard}
                keyExtractor={(item) => item.id}
                scrollEnabled={false}
                contentContainerStyle={LeadStyles.listContent}
              />
            </View>
          )}
        </ScrollView>
      </View>
    </Container>
  );
};

export default Leads;

