import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  StatusBar,
  Share,
  Alert,
} from 'react-native';
import Container from '../../components/common/container';
import { COLORS, FF, FS } from '../../constants';
import Images from '../../constants/images';
import { useSelector } from 'react-redux';
import { selectUserDetailData } from '../../store/selectors/auth';
import RIDCardStyles from './styles/ridCardStyles';

const RIDCard = (props: any) => {
  const { userData } = useSelector((state: any) => state.otp);
  const userDetailData = useSelector(selectUserDetailData);
  const user = userDetailData?.data?.result;

  // Generate R-ID number (format: RID-XXXX-XXXX-XXXX)
  const generateRIDNumber = () => {
    try {
      const userId = userData?._id || user?._id || '0000';
      const userIdStr = String(userId);
      const lastFour = userIdStr.slice(-4).padStart(4, '0');
      const middle = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
      const first = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
      return `RID-${first}-${middle}-${lastFour}`;
    } catch (error) {
      return `RID-${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}-${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}-${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`;
    }
  };

  const [ridNumber] = useState(generateRIDNumber());
  const [issueDate] = useState(new Date().toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  }));

  const handleShare = async () => {
    try {
      const message = `Real Estate R-ID Card\n\nName: ${userData?.firstName || ''} ${userData?.lastName || ''}\nR-ID: ${ridNumber}\nVerified Channel Partner`;
      await Share.share({
        message: message,
        title: 'My R-ID Card',
      });
    } catch (error) {
      Alert.alert('Error', 'Unable to share R-ID card');
    }
  };

  const handleEdit = () => {
    try {
      if (props.navigation) {
        props.navigation.navigate('Profile');
      }
    } catch (error) {
      console.error('Navigation error:', error);
    }
  };

  return (
    <Container>
      <StatusBar barStyle="light-content" backgroundColor="#1E40AF" />
      <View style={RIDCardStyles.container}>
        {/* Header */}
        <View style={RIDCardStyles.header}>
          <View style={RIDCardStyles.backButton} />
          <Text style={RIDCardStyles.headerTitle}>R-ID Card</Text>
          <TouchableOpacity onPress={handleShare} style={RIDCardStyles.shareButton}>
            <Image source={Images.SHARE} style={RIDCardStyles.shareIcon} />
          </TouchableOpacity>
        </View>

        <ScrollView
          style={RIDCardStyles.scrollView}
          contentContainerStyle={RIDCardStyles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Card ID Image Display */}
          <View style={RIDCardStyles.cardImageDisplayContainer}>
            <Image
              source={Images.RID}
              style={RIDCardStyles.cardImageDisplay}
              resizeMode="contain"
            />
          </View>

          {/* R-ID Card */}
          <View style={RIDCardStyles.cardContainer}>
            <View style={RIDCardStyles.card}>
              {/* Card ID Image - Background/Watermark */}
              <View style={RIDCardStyles.cardImageContainer}>
                <Image
                  source={Images.RID}
                  style={RIDCardStyles.cardImage}
                  resizeMode="contain"
                />
              </View>

              {/* Card Header with Logo */}
              <View style={RIDCardStyles.cardHeader}>
                <View style={RIDCardStyles.logoContainer}>
                  <View style={RIDCardStyles.logoCircle}>
                    <Text style={RIDCardStyles.logoText}>R</Text>
                  </View>
                </View>
                <View style={RIDCardStyles.headerTextContainer}>
                  <Text style={RIDCardStyles.cardTitle}>REAL ESTATE</Text>
                  <Text style={RIDCardStyles.cardSubtitle}>VERIFIED CHANNEL PARTNER</Text>
                  <Text style={RIDCardStyles.cardSubtitle2}>R-ID CARD</Text>
                </View>
              </View>

              {/* Divider */}
              <View style={RIDCardStyles.divider} />

              {/* Card Body */}
              <View style={RIDCardStyles.cardBody}>
                {/* Photo Section */}
                <View style={RIDCardStyles.photoSection}>
                  <View style={RIDCardStyles.photoContainer}>
                    {userData?.profileImage ? (
                      <Image
                        source={{ uri: userData.profilePath + userData.profileImage }}
                        style={RIDCardStyles.photo}
                      />
                    ) : (
                      <View style={RIDCardStyles.photoPlaceholder}>
                        <Text style={RIDCardStyles.photoPlaceholderText}>
                          {(userData?.firstName?.[0] || 'U') + (userData?.lastName?.[0] || '')}
                        </Text>
                      </View>
                    )}
                  </View>
                  <View style={RIDCardStyles.verificationBadge}>
                    <Text style={RIDCardStyles.verificationText}>✓ VERIFIED</Text>
                  </View>
                </View>

                {/* Details Section */}
                <View style={RIDCardStyles.detailsSection}>
                  <View style={RIDCardStyles.detailRow}>
                    <Text style={RIDCardStyles.detailLabel}>Name</Text>
                    <Text style={RIDCardStyles.detailValue}>
                      {userData?.firstName || ''} {userData?.lastName || ''}
                    </Text>
                  </View>

                  <View style={RIDCardStyles.detailRow}>
                    <Text style={RIDCardStyles.detailLabel}>R-ID Number</Text>
                    <Text style={[RIDCardStyles.detailValue, RIDCardStyles.ridNumber]}>
                      {ridNumber}
                    </Text>
                  </View>

                  <View style={RIDCardStyles.detailRow}>
                    <Text style={RIDCardStyles.detailLabel}>Phone</Text>
                    <Text style={RIDCardStyles.detailValue}>
                      {userData?.countryCode || '+91'} {userData?.phoneNumber || ''}
                    </Text>
                  </View>

                  <View style={RIDCardStyles.detailRow}>
                    <Text style={RIDCardStyles.detailLabel}>Email</Text>
                    <Text style={RIDCardStyles.detailValue} numberOfLines={1}>
                      {userData?.email || 'N/A'}
                    </Text>
                  </View>

                  {userData?.gender && (
                    <View style={RIDCardStyles.detailRow}>
                      <Text style={RIDCardStyles.detailLabel}>Gender</Text>
                      <Text style={RIDCardStyles.detailValue}>
                        {userData.gender}
                      </Text>
                    </View>
                  )}

                  {userData?.dob && (
                    <View style={RIDCardStyles.detailRow}>
                      <Text style={RIDCardStyles.detailLabel}>Date of Birth</Text>
                      <Text style={RIDCardStyles.detailValue}>
                        {(() => {
                          try {
                            const dob = userData.dob;
                            if (typeof dob === 'string') {
                              // Handle different date formats
                              if (dob.includes('-')) {
                                const [year, month, day] = dob.split('-');
                                const date = new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
                                return date.toLocaleDateString('en-IN', {
                                  day: '2-digit',
                                  month: 'short',
                                  year: 'numeric'
                                });
                              }
                            }
                            return new Date(dob).toLocaleDateString('en-IN', {
                              day: '2-digit',
                              month: 'short',
                              year: 'numeric'
                            });
                          } catch (error) {
                            return userData.dob;
                          }
                        })()}
                      </Text>
                    </View>
                  )}

                  {user?.agencyName && (
                    <View style={RIDCardStyles.detailRow}>
                      <Text style={RIDCardStyles.detailLabel}>Agency</Text>
                      <Text style={RIDCardStyles.detailValue}>
                        {user.agencyName}
                      </Text>
                    </View>
                  )}

                  <View style={RIDCardStyles.detailRow}>
                    <Text style={RIDCardStyles.detailLabel}>Issue Date</Text>
                    <Text style={RIDCardStyles.detailValue}>{issueDate}</Text>
                  </View>
                </View>
              </View>

              {/* Card Footer */}
              <View style={RIDCardStyles.cardFooter}>
                <View style={RIDCardStyles.footerDivider} />
                <Text style={RIDCardStyles.footerText}>
                  This is an official verification card for Real Estate Channel Partners
                </Text>
                <Text style={RIDCardStyles.footerText2}>
                  Valid for verification and identification purposes
                </Text>
              </View>
            </View>

            {/* Action Buttons */}
            <View style={RIDCardStyles.actionButtons}>
              <TouchableOpacity
                style={[RIDCardStyles.editButton, { marginRight: 6 }]}
                onPress={handleEdit}
                activeOpacity={0.8}
              >
                <Image source={Images.EDIT} style={RIDCardStyles.editIcon} />
                <Text style={RIDCardStyles.editButtonText}>Edit Profile</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[RIDCardStyles.shareButtonCard, { marginLeft: 6 }]}
                onPress={handleShare}
                activeOpacity={0.8}
              >
                <Image source={Images.SHARE} style={RIDCardStyles.shareIconCard} />
                <Text style={RIDCardStyles.shareButtonText}>Share Card</Text>
              </TouchableOpacity>
            </View>

            {/* Info Section */}
            <View style={RIDCardStyles.infoSection}>
              <View style={RIDCardStyles.infoCard}>
                <Text style={RIDCardStyles.infoTitle}>About R-ID</Text>
                <Text style={RIDCardStyles.infoText}>
                  R-ID (Real Estate Identification) is your official verification card as a Channel Partner in the real estate industry. This card serves as proof of your verified status and can be used for identification and verification purposes.
                </Text>
              </View>

              <View style={RIDCardStyles.infoCard}>
                <Text style={RIDCardStyles.infoTitle}>Benefits</Text>
                <View style={RIDCardStyles.benefitsList}>
                  <Text style={RIDCardStyles.benefitItem}>• Official verification status</Text>
                  <Text style={RIDCardStyles.benefitItem}>• Professional identification</Text>
                  <Text style={RIDCardStyles.benefitItem}>• Access to exclusive features</Text>
                  <Text style={RIDCardStyles.benefitItem}>• Trusted partner recognition</Text>
                </View>
              </View>
            </View>
          </View>
        </ScrollView>
      </View>
    </Container>
  );
};

export default RIDCard;

