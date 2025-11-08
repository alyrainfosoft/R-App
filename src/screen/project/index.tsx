import React, { useState } from 'react';
import {
  Container,
  HeaderComponent,
} from '../../components/common';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
  FlatList,
} from 'react-native';
import { COLORS, FF, FS, LH } from '../../constants';

// List of areas
const AREA_LIST = [
  'Vaishnodevi',
  'Gota',
  'Bopal',
  'Ghuma',
  'Navrangpura',
];

// Dummy property data per area, now with extra info for card UI
const PLACEHOLDER_IMAGES = [
  'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=500&q=80',
  'https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=500&q=80',
  'https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&w=500&q=80',
  'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&w=500&q=80',
  'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=500&q=80',
];
const getImage = (index: number) =>
  PLACEHOLDER_IMAGES[index % PLACEHOLDER_IMAGES.length];

const PROPERTY_MAP: Record<
  string,
  {
    id: string;
    name: string;
    price: string;
    image: string;
    status?: 'BOOKED' | 'AVAILABLE';
    tags?: string[];
    size?: string;
    facing?: string;
    location?: string;
  }[]
> = {
  Vaishnodevi: [
    {
      id: '1',
      name: 'P-201',
      price: '₹40L',
      image: getImage(0),
      status: 'BOOKED',
      tags: [],
      size: '1000 sq.ft',
      facing: 'South',
      location: 'Sector 62, Noida',
    },
    {
      id: '2',
      name: 'P-202',
      price: '₹65L',
      image: getImage(1),
      status: 'AVAILABLE',
      tags: ['CORNER'],
      size: '1800 sq.ft',
      facing: 'West',
      location: 'Sector 62, Noida',
    },
  ],
  Gota: [
    {
      id: '3',
      name: 'P-301',
      price: '₹55L',
      image: getImage(2),
      status: 'BOOKED',
      tags: [],
      size: '900 sq.ft',
      facing: 'East',
      location: 'Sector 48, Gota',
    },
    {
      id: '4',
      name: 'P-302',
      price: '₹70L',
      image: getImage(3),
      status: 'AVAILABLE',
      tags: ['CORNER'],
      size: '1600 sq.ft',
      facing: 'North',
      location: 'Sector 48, Gota',
    },
  ],
  Bopal: [
    {
      id: '5',
      name: 'P-101',
      price: '₹62L',
      image: getImage(4),
      status: 'AVAILABLE',
      tags: [],
      size: '1200 sq.ft',
      facing: 'West',
      location: 'Smart City, Bopal',
    },
    {
      id: '6',
      name: 'P-102',
      price: '₹88L',
      image: getImage(0),
      status: 'BOOKED',
      tags: ['CORNER'],
      size: '1750 sq.ft',
      facing: 'East',
      location: 'Smart City, Bopal',
    },
  ],
  Ghuma: [
    {
      id: '7',
      name: 'P-401',
      price: '₹45L',
      image: getImage(1),
      status: 'AVAILABLE',
      tags: [],
      size: '1100 sq.ft',
      facing: 'North',
      location: 'Royal County, Ghuma',
    },
  ],
  Navrangpura: [
    {
      id: '9',
      name: 'P-501',
      price: '₹1.05Cr',
      image: getImage(3),
      status: 'BOOKED',
      tags: ['CORNER'],
      size: '2150 sq.ft',
      facing: 'West',
      location: 'Iconic Appartments, Navrangpura',
    },
  ],
};

const screenWidth = Dimensions.get('window').width;

const CardStatusTag = ({
  label,
  type,
}: {
  label: string;
  type: 'BOOKED' | 'CORNER' | 'AVAILABLE';
}) => {
  let style = styles.tagDefault;
  let textColor = COLORS.BLACK_TEXT;
  
  if (type === 'BOOKED') {
    style = styles.tagBooked;
    textColor = '#92400E';
  } else if (type === 'CORNER') {
    style = styles.tagCorner;
    textColor = COLORS.OCEAN_BLUE_TEXT;
  } else if (type === 'AVAILABLE') {
    style = styles.tagAvailable;
    textColor = COLORS.GREEN_TEXT;
  }
  
  return (
    <View style={style}>
      <Text style={[styles.tagLabel, { color: textColor }]}>
        {label}
      </Text>
    </View>
  );
};

const PropertyCard = ({
  item,
}: {
  item: {
    id: string;
    name: string;
    price: string;
    image: string;
    status?: 'BOOKED' | 'AVAILABLE';
    tags?: string[];
    size?: string;
    facing?: string;
    location?: string;
  };
}) => {
  // Collect all tags to render
  const tagsToRender: Array<{ type: 'BOOKED' | 'CORNER' | 'AVAILABLE'; label: string }> = [];
  if (item.tags?.includes('CORNER')) {
    tagsToRender.push({ type: 'CORNER', label: 'CORNER' });
  }
  if (item.status === 'AVAILABLE') {
    tagsToRender.push({ type: 'AVAILABLE', label: 'AVAILABLE' });
  }
  if (item.status === 'BOOKED') {
    tagsToRender.push({ type: 'BOOKED', label: 'BOOKED' });
  }

  return (
    <View style={styles.propertyCardContainer}>
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: item.image }}
          style={styles.propertyImageCard}
          resizeMode="cover"
        />
        <View style={styles.tagsRow}>
          {tagsToRender.map((tag, index) => (
            <View key={tag.type} style={index > 0 ? { marginLeft: 8 } : undefined}>
              <CardStatusTag type={tag.type} label={tag.label} />
            </View>
          ))}
        </View>
      </View>
      <View style={styles.propertyCardInner}>
        <View style={styles.propertyInfoBlock}>
          <Text style={styles.propertyName}>{item.name}</Text>
          <Text style={styles.propertyLocation}>
            <Text style={styles.locationIcon}>📍 </Text>
            {item.location}
          </Text>
          <View style={styles.propertyDetailsRow}>
            <View style={[styles.detailItem, { marginRight: 8 }]}>
              <Text style={styles.detailLabel}>Size</Text>
              <Text style={styles.detailStrong}>{item.size}</Text>
            </View>
            <View style={[styles.detailItem, { marginLeft: 8 }]}>
              <Text style={styles.detailLabel}>Facing</Text>
              <Text style={styles.detailStrong}>{item.facing}</Text>
            </View>
          </View>
          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>Price</Text>
            <Text style={styles.priceValue}>{item.price}</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

const Project = (props: any) => {
  const [selectedArea, setSelectedArea] = useState<string | null>(null);

  // For Area selection screen
  const renderAreaItem = ({ item }: { item: string }) => (
    <TouchableOpacity
      style={[
        styles.areaItem,
        selectedArea === item && styles.selectedAreaItem,
      ]}
      onPress={() => {
        setSelectedArea(item);
      }}
      activeOpacity={0.88}
    >
      <Text
        style={[
          styles.areaText,
          selectedArea === item && styles.selectedAreaText,
        ]}
      >
        {item}
      </Text>
    </TouchableOpacity>
  );

  // Render property card in FlatList
  const renderPropertyCard = ({ item }: { item: typeof PROPERTY_MAP[string][0] }) => (
    <PropertyCard item={item} />
  );

  const getProperties = () =>
    selectedArea ? PROPERTY_MAP[selectedArea] || [] : [];

  return (
    <Container>
      <HeaderComponent
        Title={selectedArea ? selectedArea : 'Project'}
        onPress={() => {
          if (selectedArea) {
            setSelectedArea(null);
          } else {
            props.navigation.goBack();
          }
        }}
      />
      {!selectedArea ? (
        <>
          <Text style={styles.sectionTitle}>Areas</Text>
          <FlatList
            data={AREA_LIST}
            keyExtractor={(item) => item}
            renderItem={renderAreaItem}
            contentContainerStyle={{ paddingVertical: 18 }}
          />
        </>
      ) : (
        <>
          <Text style={styles.sectionTitle}>{selectedArea} Properties</Text>
          <FlatList
            data={getProperties()}
            keyExtractor={(item) => item.id}
            renderItem={renderPropertyCard}
            contentContainerStyle={styles.propertiesListContainer}
            showsVerticalScrollIndicator={true}
            ListEmptyComponent={
              <Text style={styles.noProperties}>No properties found.</Text>
            }
          />
        </>
      )}
    </Container>
  );
};

const styles = StyleSheet.create({
  sectionTitle: {
    fontSize: FS.FS18,
    fontFamily: FF[600],
    marginHorizontal: 15,
    marginTop: 16,
    marginBottom: 8,
    color: COLORS.BLACK_TEXT,
  },

  // ------------------ Area List
  areaItem: {
    backgroundColor: COLORS.LIGHT_GRAY,
    borderRadius: 12,
    paddingVertical: 18,
    paddingHorizontal: 20,
    marginHorizontal: 15,
    marginVertical: 6,
    elevation: 2,
    shadowColor: COLORS.BLACK,
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  selectedAreaItem: {
    backgroundColor: '#FFFBEA',
    borderColor: COLORS.YELLOW_BORDER,
    borderWidth: 1.5,
  },
  areaText: {
    fontSize: FS.FS16,
    fontFamily: FF[500],
    color: COLORS.BLACK_TEXT,
    letterSpacing: 0.1,
  },
  selectedAreaText: {
    color: '#92400E',
    fontFamily: FF[600],
  },

  // ------------------ Card
  propertyCardContainer: {
    width: screenWidth * 0.9,
    backgroundColor: COLORS.WHITE,
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: COLORS.BLACK,
    shadowOpacity: 0.12,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    marginBottom: 16,
    alignSelf: 'center',
    borderWidth: 1,
    borderColor: COLORS.BORDER_GREY,
  },
  imageContainer: {
    position: 'relative',
    width: '100%',
    height: 200,
  },
  propertyImageCard: {
    width: '100%',
    height: '100%',
    backgroundColor: COLORS.LIGHT_GRAY,
  },
  tagsRow: {
    position: 'absolute',
    top: 12,
    right: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  propertyCardInner: {
    padding: 16,
  },
  propertyInfoBlock: {
    width: '100%',
  },
  propertyName: {
    fontSize: FS.FS20,
    fontFamily: FF[600],
    color: COLORS.BLACK_TEXT,
    marginBottom: 8,
    lineHeight: LH.LH24,
  },
  propertyLocation: {
    fontSize: FS.FS14,
    fontFamily: FF[400],
    color: COLORS.GREY_TEXT,
    marginBottom: 16,
    lineHeight: LH.LH20,
  },
  locationIcon: {
    fontSize: FS.FS14,
    color: COLORS.GREY_TEXT,
  },
  propertyDetailsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  detailItem: {
    flex: 1,
  },
  detailLabel: {
    fontSize: FS.FS11,
    fontFamily: FF[400],
    color: COLORS.GREY_TEXT,
    marginBottom: 4,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  detailStrong: {
    fontSize: FS.FS15,
    fontFamily: FF[600],
    color: COLORS.BLACK_TEXT,
    lineHeight: LH.LH20,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.BORDER_GREY,
  },
  priceLabel: {
    fontSize: FS.FS14,
    fontFamily: FF[400],
    color: COLORS.GREY_TEXT,
  },
  priceValue: {
    fontSize: FS.FS20,
    fontFamily: FF[700],
    color: COLORS.BLUE_TEXT,
    letterSpacing: 0.3,
  },
  // ------------------ Tags
  tagDefault: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: COLORS.WHITE,
  },
  tagBooked: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: '#FFFBEA',
    borderWidth: 1,
    borderColor: COLORS.YELLOW_BORDER,
  },
  tagCorner: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: COLORS.OCEAN_BLUE_BG,
    borderWidth: 1,
    borderColor: COLORS.OCEAN_BLUE_BORDER,
  },
  tagAvailable: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: COLORS.LIGHT_GREEN,
    borderWidth: 1,
    borderColor: COLORS.LIGHT_BORDER_GREEN,
  },
  tagLabel: {
    fontSize: FS.FS10,
    fontFamily: FF[600],
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  // ------------------ Properties List
  propertiesListContainer: {
    paddingVertical: 12,
    paddingBottom: 24,
  },
  noProperties: {
    textAlign: 'center',
    color: COLORS.GREY_TEXT,
    fontSize: FS.FS15,
    fontFamily: FF[400],
    marginTop: 40,
  },
});

export default Project;
