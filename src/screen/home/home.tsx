import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Alert,
  Platform,
  PermissionsAndroid,
  ScrollView,
  RefreshControl,
  FlatList,
  StatusBar,
  Image,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { HomeStyles } from './styles';
import Container from '../../components/common/container';
import Images from '../../constants/images';
import { COLORS, FF, FS } from '../../constants';
import { THEME } from '../../constants/theme';
import { userDetailAction } from '../../store/actions/auth/userDetailAction';
import { selectUserDetailData } from '../../store/selectors/auth';
import { Camera } from 'react-native-vision-camera';
import Geolocation from 'react-native-geolocation-service';
import { MakeApiRequest } from '../../services/apiService';
import { GET } from '../../constants/api';

const Home = (props: any) => {
  const dispatch = useDispatch() as any;
  const { userData } = useSelector((state: any) => state.otp);
  const userName = userData?.firstName;
  const userDetailData = useSelector(selectUserDetailData);
  const user = userDetailData?.data?.result;

  const [dashboardData, setDashboardData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const userDetailsApi = () => {
    dispatch(userDetailAction()).then((res: any) => {
      // API callback
    });
  }

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const response = await MakeApiRequest({
        apiUrl: '/api/dashboard',
        apiMethod: GET,
      });
      setDashboardData(response.data);
    } catch (error) {
      // Handle error
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchDashboardData();
  };

  useEffect(() => {
    if (user == undefined) {
      userDetailsApi();
    }
    fetchDashboardData();
  }, []);

  // Functions for permissions (remain unchanged)
  const requestCameraPermission = async (): Promise<boolean> => {
    try {
      const permission = await Camera.requestCameraPermission();
      if (permission === 'granted') {
        return true;
      } else if (permission === 'denied') {
        Alert.alert(
          'Camera Permission Required',
          'Camera access is required for attendance. Please grant camera permission.',
          [{ text: 'OK' }]
        );
        return false;
      }
      return false;
    } catch (error) {
      Alert.alert('Error', 'Unable to request camera permission.');
      return false;
    }
  };

  const requestLocationPermissionForAttendance = async (): Promise<boolean> => {
    try {
      let granted = false;

      if (Platform.OS === 'android') {
        const permission = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
          {
            title: 'Location Permission',
            message: 'This app needs access to your location for attendance verification.',
            buttonNeutral: 'Ask Me Later',
            buttonNegative: 'Cancel',
            buttonPositive: 'OK',
          }
        );
        granted = permission === PermissionsAndroid.RESULTS.GRANTED;
      } else if (Platform.OS === 'ios') {
        const permission = await Geolocation.requestAuthorization('whenInUse');
        granted = permission === 'granted';
      }

      if (!granted) {
        Alert.alert(
          'Location Permission Required',
          'Location access is required for attendance. Please grant location permission.',
          [{ text: 'OK' }]
        );
      }
      return granted;
    } catch (error) {
      Alert.alert('Error', 'Unable to request location permission.');
      return false;
    }
  };

  // Menu Items as grid icons
  const homeMenuItems = [
    { label: 'Project', image: Images.PROJECT, navigate: 'Project' },
    { label: 'Plots', image: Images.LAND, navigate: 'Plots' },
    { label: 'Leads', image: Images.FOLLOW_UP, navigate: 'Leads' },
    { label: 'Holdings', image: Images.PROJECTS, navigate: 'Holdings' },
    { label: 'Collateral', image: Images.FILE, navigate: 'Collateral' },
    { label: 'Commission', image: Images.PROJECT, navigate: 'Commission' },
    { label: 'Profile', image: Images.PROFILE, navigate: 'Profile' },
    { label: 'Feedback', image: Images.FEEDBACK, navigate: 'Feedback' },
    { label: 'R - ID', image: Images.RID, navigate: 'Profile' },
    { label: 'Community', image: Images.COMMUNITY, navigate: 'Community' },
    { label: 'Help', image: Images.SETTINGS, navigate: 'Help' },
  ];

  // Recently Added Leads data
  const recentLeadsData = [
    { clientName: 'Rohan Sharma', status: 'New', budget: '₹50L', date: '2025-11-08' },
    { clientName: 'Priya Singh', status: 'Follow-up', budget: '₹1.2Cr', date: '2025-11-07' },
    { clientName: 'Amit Patel', status: 'Site Visit', budget: '₹80L', date: '2025-11-07' },
    { clientName: 'Sneha Reddy', status: 'New', budget: '₹75L', date: '2025-11-06' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'New': return '#3B82F6';
      case 'Follow-up': return '#F59E0B';
      case 'Site Visit': return '#10B981';
      default: return '#3B82F6';
    }
  };

  const getStatusBgColor = (status: string) => {
    switch (status) {
      case 'New': return '#DBEAFE';
      case 'Follow-up': return '#FEF3C7';
      case 'Site Visit': return '#D1FAE5';
      default: return '#DBEAFE';
    }
  };

  const handleMenuPress = (item: any) => {
    if (item.navigate) {
      try {
        props.navigation.navigate(item.navigate);
      } catch (error) {
        Alert.alert(
          'Navigation Error',
          `Unable to navigate to ${item.label}. Please check if the screen is registered.`,
          [{ text: 'OK' }]
        );
      }
    } else {
      Alert.alert(
        'Coming Soon',
        "We'll be introducing this feature soon.",
        [{ text: 'OK' }]
      );
    }
  };

  return (
    <Container>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <ScrollView
        style={{ flex: 1, backgroundColor: THEME.BACKGROUND_COLOR }}
        contentContainerStyle={{ flexGrow: 1 }}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={{
          backgroundColor: '#fff',
          paddingVertical: 24,
          paddingHorizontal: 20,
          borderBottomLeftRadius: 18,
          borderBottomRightRadius: 18,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.03,
          shadowRadius: 4,
          elevation: 2,
        }}>
          <Text style={{
            color: THEME.PRIMARY_FONT,
            fontSize: THEME.TYPOGRAPHY.H1.fontSize,
            lineHeight: THEME.TYPOGRAPHY.H1.lineHeight,
            fontFamily: FF[500],
            marginBottom: 6,
          }}>
            {userName ? `Welcome, ${userName}` : 'Welcome!'}
          </Text>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <View style={{
              backgroundColor: COLORS.LIGHT_BLUE,
              borderRadius: 28,
              width: 36,
              height: 36,
              justifyContent: 'center',
              alignItems: 'center',
              marginRight: 10,
            }}>
              <Text style={{ fontSize: 18, fontFamily: FF[600], color: COLORS.DARK_BLUE }}>
                {userName ? userName.charAt(0).toUpperCase() : 'A'}
              </Text>
            </View>
            <Text style={{
              fontSize: THEME.TYPOGRAPHY.H3.fontSize,
              lineHeight: THEME.TYPOGRAPHY.H3.lineHeight,
              color: THEME.SECONDARY_FONT,
              fontFamily: FF[500]
            }}>
              {user?.agencyName || 'Agency Name'}
            </Text>
          </View>
        </View>

        {/* Stats Section */}
        <View style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          marginTop: 18,
          marginBottom: 10,
          paddingHorizontal: 16,
        }}>
          {/* Lead Count Card */}
          <View style={{
            flex: 1,
            marginRight: 7,
            backgroundColor: '#fff',
            borderRadius: 14,
            alignItems: 'center',
            paddingVertical: 16,
            elevation: 1,
            shadowColor: '#000',
            shadowOpacity: 0.06,
            shadowRadius: 4,
            shadowOffset: { width: 0, height: 2 }
          }}>
            <Text style={{ 
              fontSize: THEME.TYPOGRAPHY.H2.fontSize, 
              lineHeight: THEME.TYPOGRAPHY.H2.lineHeight,
              fontFamily: FF[500], 
              color: THEME.PRIMARY_FONT, 
              marginBottom: 2 
            }}>
              {dashboardData?.totalLeads ?? 128}
            </Text>
            <Text style={{ 
              fontSize: THEME.TYPOGRAPHY.H4.fontSize, 
              lineHeight: THEME.TYPOGRAPHY.H4.lineHeight,
              color: THEME.SECONDARY_FONT, 
              fontFamily: FF[500] 
            }}>
              Total Leads
            </Text>
          </View>
          {/* Holdings Card */}
          <View style={{
            flex: 1,
            marginHorizontal: 7,
            backgroundColor: '#fff',
            borderRadius: 14,
            alignItems: 'center',
            paddingVertical: 16,
            elevation: 1,
            shadowColor: '#000',
            shadowOpacity: 0.06,
            shadowRadius: 4,
            shadowOffset: { width: 0, height: 2 }
          }}>
            <Text style={{ 
              fontSize: THEME.TYPOGRAPHY.H2.fontSize, 
              lineHeight: THEME.TYPOGRAPHY.H2.lineHeight,
              fontFamily: FF[500], 
              color: THEME.PRIMARY_FONT, 
              marginBottom: 2 
            }}>
              {dashboardData?.totalHoldings ?? 12}
            </Text>
            <Text style={{ 
              fontSize: THEME.TYPOGRAPHY.H4.fontSize, 
              lineHeight: THEME.TYPOGRAPHY.H4.lineHeight,
              color: THEME.SECONDARY_FONT, 
              fontFamily: FF[500] 
            }}>
              Holdings
            </Text>
          </View>
          {/* Commission Card */}
          <View style={{
            flex: 1,
            marginLeft: 7,
            backgroundColor: '#fff',
            borderRadius: 14,
            alignItems: 'center',
            paddingVertical: 16,
            elevation: 1,
            shadowColor: '#000',
            shadowOpacity: 0.06,
            shadowRadius: 4,
            shadowOffset: { width: 0, height: 2 }
          }}>
            <Text style={{ 
              fontSize: THEME.TYPOGRAPHY.H2.fontSize, 
              lineHeight: THEME.TYPOGRAPHY.H2.lineHeight,
              fontFamily: FF[500], 
              color: THEME.PRIMARY_FONT, 
              marginBottom: 2 
            }}>
              ₹{(dashboardData?.totalCommission ?? 850000).toLocaleString('en-IN')}
            </Text>
            <Text style={{ 
              fontSize: THEME.TYPOGRAPHY.H4.fontSize, 
              lineHeight: THEME.TYPOGRAPHY.H4.lineHeight,
              color: THEME.SECONDARY_FONT, 
              fontFamily: FF[500] 
            }}>
              Commission
            </Text>
          </View>
        </View>

        {/* Main Menu: 3 columns grid */}
        <View style={{
          marginTop: 8,
          marginBottom: 18,
          marginHorizontal: 12,
        }}>
          <FlatList
            data={homeMenuItems}
            numColumns={3}
            scrollEnabled={false}
            keyExtractor={(item, idx) => item.label + idx}
            renderItem={({ item }) => (
              <TouchableOpacity
                activeOpacity={0.8}
                style={{
                  flex: 1,
                  margin: 6,
                  backgroundColor: '#fff',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: 13,
                  paddingVertical: 18,
                  shadowColor: '#000',
                  shadowOpacity: 0.05,
                  shadowRadius: 2,
                  shadowOffset: { width: 0, height: 1 },
                  elevation: 1,
                  minHeight: 95,
                }}
                onPress={() => handleMenuPress(item)}
              >
                <Image
                  source={item.image}
                  style={{
                    width: 30,
                    height: 30,
                    resizeMode: 'contain',
                    marginBottom: 7,
                  }}
                />
                <Text style={{
                  fontSize: THEME.TYPOGRAPHY.H4.fontSize,
                  lineHeight: THEME.TYPOGRAPHY.H4.lineHeight,
                  fontFamily: FF[500],
                  color: THEME.PRIMARY_FONT,
                  textAlign: 'center'
                }}>
                  {item.label}
                </Text>
              </TouchableOpacity>
            )}
          />
        </View>

        {/* Recently Added Leads */}
        <View style={{
          marginHorizontal: 16,
          marginTop: -2,
          marginBottom: 24,
        }}>
          <Text style={{
            fontSize: THEME.TYPOGRAPHY.H2.fontSize,
            lineHeight: THEME.TYPOGRAPHY.H2.lineHeight,
            fontFamily: FF[500],
            color: THEME.PRIMARY_FONT,
            marginBottom: 8,
            marginLeft: 5,
          }}>
            Recently Added Leads
          </Text>
          <View style={{
            backgroundColor: '#fff',
            borderRadius: 13,
            shadowColor: '#000',
            shadowOpacity: 0.05,
            shadowRadius: 2,
            shadowOffset: { width: 0, height: 1 },
            elevation: 1,
            padding: 13,
          }}>
            {recentLeadsData.map((lead, idx) => (
              <View key={idx} style={{
                flexDirection: 'row',
                alignItems: 'center',
                paddingVertical: 8,
                borderBottomWidth: idx !== recentLeadsData.length - 1 ? 0.5 : 0,
                borderBottomColor: THEME.BORDER_COLOR,
              }}>
                <View style={{ flex: 2.4 }}>
                  <Text style={{
                    fontSize: THEME.TYPOGRAPHY.H3.fontSize,
                    lineHeight: THEME.TYPOGRAPHY.H3.lineHeight,
                    fontFamily: FF[500],
                    color: THEME.PRIMARY_FONT
                  }}>
                    {lead.clientName}
                  </Text>
                </View>
                <View style={{
                  flex: 1.5,
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <View style={{
                    backgroundColor: getStatusBgColor(lead.status),
                    borderRadius: 11,
                    paddingHorizontal: 10,
                    paddingVertical: 2,
                  }}>
                    <Text style={{
                      fontSize: THEME.TYPOGRAPHY.H4.fontSize,
                      lineHeight: THEME.TYPOGRAPHY.H4.lineHeight,
                      fontFamily: FF[500],
                      color: getStatusColor(lead.status)
                    }}>
                      {lead.status}
                    </Text>
                  </View>
                </View>
                <View style={{ flex: 1.3, alignItems: 'center' }}>
                  <Text style={{
                    fontSize: THEME.TYPOGRAPHY.H3.fontSize,
                    lineHeight: THEME.TYPOGRAPHY.H3.lineHeight,
                    color: THEME.PRIMARY_FONT,
                    fontFamily: FF[500]
                  }}>{lead.budget}</Text>
                </View>
                <View style={{ flex: 1.5, alignItems: 'flex-end' }}>
                  <Text style={{
                    fontSize: THEME.TYPOGRAPHY.H4.fontSize,
                    lineHeight: THEME.TYPOGRAPHY.H4.lineHeight,
                    fontFamily: FF[400],
                    color: THEME.SECONDARY_FONT
                  }}>{lead.date}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </Container>
  );
};

export default Home;
