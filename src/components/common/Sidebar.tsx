import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Image } from 'react-native';
import { COLORS, FF, FS } from '../../constants';
import Images from '../../constants/images';

interface SidebarItem {
  label: string;
  icon: any;
  navigate: string;
}

interface SidebarProps {
  navigation: any;
  activeRoute?: string;
}

const Sidebar: React.FC<SidebarProps> = ({ navigation, activeRoute = 'Dashboard' }) => {
  const sidebarItems: SidebarItem[] = [
    {
      label: 'Dashboard',
      icon: Images.HOME,
      navigate: 'Home',
    },
    {
      label: 'Project',
      icon: Images.PROJECT,
      navigate: 'Project',
    },
    {
      label: 'Inventory',
      icon: Images.PROJECTS,
      navigate: 'Plots',
    },
    {
      label: 'Leads',
      icon: Images.FOLLOW_UP,
      navigate: 'Leads',
    },
    {
      label: 'Holdings',
      icon: Images.PROJECTS,
      navigate: 'Holdings',
    },
    {
      label: 'Collateral',
      icon: Images.FILE,
      navigate: 'Collateral',
    },
    {
      label: 'Commission',
      icon: Images.PROJECT,
      navigate: 'Commission',
    },
    {
      label: 'Profile',
      icon: Images.PROFILE,
      navigate: 'Profile',
    },
  ];

  const handleNavigation = (route: string) => {
    try {
      if (route === 'Home') {
        navigation.navigate('MainTabs', { screen: 'Home' });
      } else {
        navigation.navigate(route);
      }
    } catch (error) {
      console.error(`Navigation error for ${route}:`, error);
    }
  };

  return (
    <View style={styles.sidebar}>
      <View style={styles.sidebarHeader}>
        <Text style={styles.sidebarTitle}>CP Portal</Text>
      </View>
      <View style={styles.sidebarMenu}>
        {sidebarItems.map((item, index) => {
          const isActive = activeRoute === item.label || (activeRoute === 'Home' && item.label === 'Dashboard');
          return (
            <TouchableOpacity
              key={index}
              style={[styles.menuItem, isActive && styles.menuItemActive]}
              onPress={() => handleNavigation(item.navigate)}
              activeOpacity={0.7}
            >
              <Image
                source={item.icon}
                style={[
                  styles.menuIcon,
                  { tintColor: isActive ? COLORS.WHITE : '#9CA3AF' }
                ]}
              />
              <Text style={[styles.menuLabel, isActive && styles.menuLabelActive]}>
                {item.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  sidebar: {
    width: '25%',
    backgroundColor: '#1F2937',
    height: '100%',
    paddingTop: 20,
  },
  sidebarHeader: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  sidebarTitle: {
    fontSize: FS.FS24,
    fontFamily: FF[700],
    color: COLORS.WHITE,
    letterSpacing: 0.5,
  },
  sidebarMenu: {
    flex: 1,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 20,
    marginVertical: 2,
  },
  menuItemActive: {
    backgroundColor: '#3B82F6',
    borderLeftWidth: 0,
  },
  menuIcon: {
    width: 20,
    height: 20,
    marginRight: 12,
    tintColor: '#9CA3AF',
  },
  menuLabel: {
    fontSize: FS.FS14,
    fontFamily: FF[500],
    color: '#9CA3AF',
  },
  menuLabelActive: {
    color: COLORS.WHITE,
    fontFamily: FF[600],
  },
});

export default Sidebar;

