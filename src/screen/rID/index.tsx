import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  SafeAreaView,
  Dimensions,
  FlatList,
  TouchableOpacity,
  Modal,
  TextInput,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { COLORS, IMAGES } from '../../constants';
import LinearGradient from 'react-native-linear-gradient';
import AntDesign from 'react-native-vector-icons/AntDesign';

const { width } = Dimensions.get('window');

const CARD_HEIGHT = 226;
const CARD_WIDTH = width * 0.95;

const defaultUserData = {
  fullName: '',
  id: '',
  company: '',
  designation: '',
  phone: '',
  email: '',
  photo: null,
  logo: null,
};

function generateRandomId() {
  return 'RID-' + Math.random().toString(36).substring(2, 10).toUpperCase();
}

const RIdCard = ({
  user,
  onPressEdit,
  onPressDelete,
  isSelected
}: {
  user: typeof defaultUserData;
  onPressEdit: () => void;
  onPressDelete: () => void;
  isSelected?: boolean;
}) => {
  return (
    <View
      style={[
        styles.shadowCardWrap,
        isSelected ? { borderWidth: 2, borderColor: '#ffb92c' } : {},
      ]}
    >
      <LinearGradient
        colors={[
          '#29245a',
          '#442674',
          '#ffb92c',
        ]}
        start={{ x: 0.1, y: 0.3 }}
        end={{ x: 1, y: 1 }}
        style={styles.card}
      >
        {/* Top Row: Logo + Chip + R-ID */}
        <View style={styles.topRow}>
          <Image
            source={user.logo || IMAGES.RID || require('../../assets/images/r-id.png')}
            style={styles.logo}
            resizeMode="contain"
          />
          <View style={styles.chipWrap}>
            <Image
              source={IMAGES.RID || require('../../assets/images/r-id.png')}
              style={styles.chip}
              resizeMode="contain"
            />
          </View>
          <View style={{ alignItems: 'flex-end', flex: 1 }}>
            <Text style={styles.rIdText}>R - ID</Text>
          </View>
        </View>
        {/* Middle Section: User photo and name/id */}
        <View style={styles.row}>
          <View style={styles.photoCircle}>
            {user.photo ? (
              <Image
                source={typeof user.photo === 'string' ? { uri: user.photo } : IMAGES.PROFILE}
                style={styles.photoImg}
                resizeMode="cover"
              />
            ) : (
              <Image
                source={IMAGES.PROFILE}
                style={styles.photoImg}
                resizeMode="cover"
              />
            )}
          </View>
          <View style={{ marginLeft: 18, flex: 1, justifyContent: 'center' }}>
            <Text
              style={[
                styles.name,
                { color: user.fullName ? '#fff' : '#ffd680a0', fontStyle: user.fullName ? 'normal' : 'italic' },
              ]}
              numberOfLines={1}
            >
              {user.fullName || 'Full name'}
            </Text>
            <Text style={styles.id}>{user.id || 'R-ID'}</Text>
          </View>
          <View style={styles.cardActions}>
            <TouchableOpacity onPress={onPressEdit} style={styles.iconBtn}>
              <AntDesign name="edit" size={18} color="#FFD700" />
            </TouchableOpacity>
            <TouchableOpacity onPress={onPressDelete} style={styles.iconBtn}>
              <AntDesign name="delete" size={18} color="#e94f4f" />
            </TouchableOpacity>
          </View>
        </View>
        {/* Company info */}
        <View style={styles.infoRow}>
          <Text style={styles.company} numberOfLines={1}>
            {user.company || 'Company Name'}
          </Text>
          <Text style={styles.designation} numberOfLines={1}>
            {user.designation || 'Designation'}
          </Text>
        </View>
        {/* Contact Row */}
        <View style={styles.contactRow}>
          <Text style={styles.contact}>{user.phone || '+91'}</Text>
          <Text style={styles.contact}>|</Text>
          <Text numberOfLines={1} ellipsizeMode="tail" style={styles.contact}>
            {user.email || 'user@email'}
          </Text>
        </View>
        {/* Bottom Left: Validity or custom tag */}
        <View style={styles.bottomTag}>
          <Text style={styles.bottomTagText}>{'Member'.toUpperCase()}</Text>
        </View>
      </LinearGradient>
    </View>
  );
};

const initialUsers = [
  {
    fullName: 'Rahul Jain',
    id: 'RID-22094-878787',
    company: 'RealtyHive India Pvt Ltd',
    designation: 'Sr. Business Associate',
    phone: '+91 9876543210',
    email: 'rahul.jain@ridhive.com',
    photo: null,
    logo: null,
  },
];

const RIdScreen = () => {
  const navigation = useNavigation();
  const [users, setUsers] = useState(initialUsers);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [editMode, setEditMode] = useState<'edit' | null>(null);
  const [currentUser, setCurrentUser] = useState({ ...defaultUserData });

  const scrollRef = useRef<FlatList>(null);

  // Open Edit User Dialog
  const openEdit = (index: number) => {
    setCurrentUser({ ...users[index] });
    setSelectedIdx(index);
    setEditMode('edit');
    setModalVisible(true);
  };

  // Save user
  const handleSave = () => {
    if (!currentUser.fullName || !currentUser.company || !currentUser.designation) {
      Alert.alert('Missing', 'Full name, company, and designation are required.');
      return;
    }
    // No add mode, only edit mode
    if (editMode === 'edit' && selectedIdx !== null) {
      setUsers(prev => prev.map((u, i) => (i === selectedIdx ? currentUser : u)));
    }
    setModalVisible(false);
    setEditMode(null);
  };

  // Delete user
  const onPressDelete = (index: number) => {
    Alert.alert('Delete', 'Are you sure you want to remove this R-ID?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Remove', style: 'destructive', onPress: () => {
          setUsers(prev => prev.filter((u, i) => i !== index));
          setSelectedIdx(null);
        }
      }
    ]);
  };

  // On Card Tap: select card
  const onCardPress = (idx: number) => {
    setSelectedIdx(idx === selectedIdx ? null : idx);
  };

  const EditModal = (
    <Modal
      visible={modalVisible}
      animationType="slide"
      transparent={true}
      onRequestClose={() => setModalVisible(false)}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.modalBackdrop}
      >
        <View style={styles.modalInner}>
          <Text style={styles.modalTitle}>
            {'Edit R-ID'}
          </Text>
          <ScrollView keyboardShouldPersistTaps="handled">
            <TextInput
              style={styles.input}
              placeholder="Full Name"
              placeholderTextColor="#bbb"
              value={currentUser.fullName}
              onChangeText={val => setCurrentUser(cur => ({ ...cur, fullName: val }))}
            />
            <TextInput
              style={styles.input}
              placeholder="Company"
              placeholderTextColor="#bbb"
              value={currentUser.company}
              onChangeText={val => setCurrentUser(cur => ({ ...cur, company: val }))}
            />
            <TextInput
              style={styles.input}
              placeholder="Designation"
              placeholderTextColor="#bbb"
              value={currentUser.designation}
              onChangeText={val => setCurrentUser(cur => ({ ...cur, designation: val }))}
            />
            <TextInput
              style={styles.input}
              placeholder="Phone"
              placeholderTextColor="#bbb"
              value={currentUser.phone}
              keyboardType="phone-pad"
              onChangeText={val => setCurrentUser(cur => ({ ...cur, phone: val }))}
            />
            <TextInput
              style={styles.input}
              placeholder="Email"
              placeholderTextColor="#bbb"
              value={currentUser.email}
              keyboardType="email-address"
              onChangeText={val => setCurrentUser(cur => ({ ...cur, email: val }))}
            />
            {/* Add photo/upload field or avatar change here (future) */}
          </ScrollView>
          <View style={styles.modalBtns}>
            <TouchableOpacity
              style={[styles.saveBtn, { backgroundColor: '#ffb92c' }]}
              onPress={handleSave}
            >
              <Text style={{ color: '#2d205d', fontWeight: 'bold', fontSize: 16 }}>SAVE</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.saveBtn, { backgroundColor: '#c3bcd7' }]}
              onPress={() => setModalVisible(false)}
            >
              <Text style={{ color: '#333' }}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );

  return (
    <SafeAreaView style={styles.screen}>
      <View style={[styles.bottomContainer, { flex: 1, paddingTop: 18 }]}>
        {/* Back Button */}
        <View style={styles.headerRow}>
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => {
              if (navigation.canGoBack()) navigation.goBack();
            }}
            activeOpacity={0.7}
          >
            <AntDesign name="arrowleft" size={28} color="#3d2597" />
          </TouchableOpacity>
          <Text style={styles.headerText}>Your R - ID Cards</Text>
        </View>
        <FlatList
          ref={scrollRef}
          data={users}
          keyExtractor={(_, idx) => `rid-${idx}`}
          horizontal={true}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 8 }}
          renderItem={({ item, index }) => (
            <TouchableOpacity
              activeOpacity={0.92}
              onPress={() => onCardPress(index)}
              style={{ marginHorizontal: 12 }}
            >
              <RIdCard
                user={item}
                onPressEdit={() => openEdit(index)}
                onPressDelete={() => onPressDelete(index)}
                isSelected={index === selectedIdx}
              />
            </TouchableOpacity>
          )}
        />
        {/* No Add Button */}
        {EditModal}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.LIGHT_GRAY || '#efeff4',
    justifyContent: 'flex-start',
  },
  bottomContainer: {
    alignItems: 'center',
    width: '100%',
    marginBottom: 0,
    flex: 1,
    backgroundColor: 'transparent',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    marginBottom: 12,
    marginTop: 4,
    width: '100%',
  },
  backBtn: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    // marginLeft: 0,
  },
  headerText: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#3d2597',
    marginBottom: 0,
    marginTop: 0,
    letterSpacing: 0.6,
    // Place text after back icon, horizontally
    marginLeft: 8,
  },
  shadowCardWrap: {
    width: CARD_WIDTH,
    marginVertical: 4,
    alignSelf: 'center',
    alignItems: 'center',
    borderRadius: 22,
    shadowColor: '#3f2a79',
    shadowOffset: { width: 0, height: 7 },
    shadowOpacity: 0.22,
    shadowRadius: 16,
    elevation: 12,
    backgroundColor: 'transparent',
    borderWidth: 0,
  },
  card: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    borderRadius: 20,
    paddingVertical: 22,
    paddingHorizontal: 20,
    justifyContent: 'space-between',
    shadowColor: '#22203d',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 10,
    elevation: 8,
    overflow: 'visible',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 33,
    marginBottom: 3,
  },
  logo: {
    width: 46,
    height: 33,
  },
  chipWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  chip: {
    width: 28,
    height: 21,
    opacity: 0.82,
  },
  rIdText: {
    fontSize: 23,
    fontWeight: '900',
    color: '#fff',
    letterSpacing: 1.45,
    textShadowColor: '#1e1631',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 2,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 64,
    marginVertical: 12,
    marginBottom: 4,
    position: 'relative',
  },
  photoCircle: {
    width: 60,
    height: 60,
    backgroundColor: '#fff',
    borderRadius: 30,
    overflow: 'hidden',
    borderColor: '#dbcdfe',
    borderWidth: 2.2,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 1,
  },
  photoImg: {
    width: 56,
    height: 56,
    borderRadius: 28,
  },
  name: {
    fontSize: 21,
    color: '#fff',
    fontWeight: '700',
    letterSpacing: 0.5,
    marginBottom: 3,
  },
  id: {
    fontSize: 13,
    color: '#f8ecd7',
    fontWeight: '600',
    opacity: 0.88,
    marginTop: 1,
    letterSpacing: 0.72,
  },
  infoRow: {
    marginVertical: 2,
    marginTop: 0,
    marginBottom: 2,
    paddingLeft: 4,
  },
  company: {
    color: '#fff8db',
    fontWeight: '700',
    fontSize: 16,
    letterSpacing: 0.6,
    marginBottom: 1,
  },
  designation: {
    color: '#fdc75f',
    fontSize: 13.5,
    fontWeight: '500',
    marginTop: 2,
    letterSpacing: 0.25,
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 6,
    paddingLeft: 2,
  },
  contact: {
    color: '#fff',
    fontSize: 13.5,
    marginHorizontal: 3,
    letterSpacing: 0.09,
    fontWeight: '400',
    maxWidth: CARD_WIDTH / 2.7,
  },
  bottomTag: {
    position: 'absolute',
    left: 18,
    bottom: 8,
    backgroundColor: 'rgba(255,255,255,0.17)',
    borderRadius: 8,
    paddingHorizontal: 13,
    paddingVertical: 5,
  },
  bottomTagText: {
    color: '#fffde4',
    fontSize: 11.5,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  cardActions: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 6,
    position: 'absolute',
    right: -5,
    top: 3,
  },
  iconBtn: {
    marginLeft: 3,
    padding: 6,
    borderRadius: 7,
    backgroundColor: 'rgba(255,255,255,0.12)',
  },
  // addBtn and addBtnText are not used anymore
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(60,40,90,0.37)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 22,
  },
  modalInner: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 18,
    width: "100%",
    maxWidth: 388,
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#34295c',
    alignSelf: 'center',
    marginBottom: 14,
  },
  input: {
    width: '100%',
    marginBottom: 10,
    backgroundColor: '#f7f5ff',
    padding: 11,
    borderRadius: 8,
    fontSize: 15,
    color: '#13113f',
    borderWidth: 0.6,
    borderColor: '#d2c6ff',
  },
  modalBtns: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginTop: 13,
    marginBottom: 2,
  },
  saveBtn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 8,
    marginHorizontal: 7,
  },
});

export default RIdScreen;
