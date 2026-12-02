import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  Image,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Ionicons } from '../components/Icon';
import { colors } from '../styles/colors';
import { typography } from '../styles/typography';
import { Header } from '../components/Header';
import { Badge } from '../components/Badge';
import { useUser } from '../context/UserContext';
import { useOrders } from '../context/OrderContext';
import { useWishlist } from '../context/WishlistContext';

export const ProfileScreen = ({ navigation }) => {
  const { user } = useUser();
  const { orderCount } = useOrders();
  const { wishlistCount } = useWishlist();

  const handleLogout = () => {
    Alert.alert(
      'Log Out',
      'Are you sure you want to log out of BookStore?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Log Out',
          style: 'destructive',
          onPress: () => Alert.alert('Logged Out', 'You have been logged out.'),
        },
      ]
    );
  };

  const menuSections = [
    {
      title: 'My Account',
      items: [
        {
          id: 'orders',
          icon: 'receipt-outline',
          label: 'Order History & Tracking',
          badge: orderCount > 0 ? `${orderCount}` : undefined,
          onPress: () => navigation.navigate('OrdersTab'),
        },
        {
          id: 'wishlist',
          icon: 'heart-outline',
          label: 'My Saved Wishlist',
          badge: wishlistCount > 0 ? `${wishlistCount}` : undefined,
          onPress: () => navigation.navigate('WishlistTab'),
        },
        {
          id: 'addresses',
          icon: 'location-outline',
          label: 'Saved Addresses',
          subtitle: `${user.savedAddresses.length} saved addresses`,
          onPress: () =>
            Alert.alert(
              'Saved Addresses',
              user.savedAddresses.map((a) => `${a.label}: ${a.street}, ${a.city}`).join('\n\n')
            ),
        },
        {
          id: 'payments',
          icon: 'card-outline',
          label: 'Payment Methods',
          subtitle: `${user.paymentMethods.length} cards connected`,
          onPress: () =>
            Alert.alert(
              'Payment Methods',
              user.paymentMethods
                .map((p) => `${p.brand} ending in ${p.last4} (${p.expMonth}/${p.expYear})`)
                .join('\n')
            ),
        },
      ],
    },
    {
      title: 'Preferences & Support',
      items: [
        {
          id: 'notifications',
          icon: 'notifications-outline',
          label: 'Notifications',
          subtitle: 'Discounts, order updates & book recommendations',
          onPress: () => Alert.alert('Notifications', 'Push notifications enabled.'),
        },
        {
          id: 'faq',
          icon: 'help-circle-outline',
          label: 'Help Center & FAQs',
          onPress: () =>
            Alert.alert(
              'BookStore Support',
              'Need help with an order? Contact our friendly book specialist team at support@bookstore.example.com'
            ),
        },
        {
          id: 'about',
          icon: 'information-circle-outline',
          label: 'About BookStore',
          subtitle: 'Version 1.0.0 • React Native & Expo',
          onPress: () =>
            Alert.alert(
              'About BookStore',
              'BookStore is an online e-commerce bookstore application crafted with React Native, Expo, and modular clean architecture.'
            ),
        },
      ],
    },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="My Profile" showBack={false} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* User Card */}
        <View style={styles.userCard}>
          <Image source={{ uri: user.avatar }} style={styles.avatar} />

          <View style={styles.userInfo}>
            <View style={styles.nameRow}>
              <Text style={styles.userName}>{user.name}</Text>
              <Badge label={user.tier} variant="accent" />
            </View>
            <Text style={styles.userEmail}>{user.email}</Text>
            <Text style={styles.memberSince}>Member since {user.memberSince}</Text>
          </View>
        </View>

        {/* Stats Row */}
        <View style={styles.statsCard}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{orderCount}</Text>
            <Text style={styles.statLabel}>Orders</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{wishlistCount}</Text>
            <Text style={styles.statLabel}>Wishlist</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={[styles.statNumber, { color: colors.accentDark }]}>
              {user.loyaltyPoints}
            </Text>
            <Text style={styles.statLabel}>Points</Text>
          </View>
        </View>

        {/* Menu Sections */}
        {menuSections.map((section, sIdx) => (
          <View key={`sec-${sIdx}`} style={styles.menuSection}>
            <Text style={styles.menuSectionTitle}>{section.title}</Text>
            <View style={styles.menuGroup}>
              {section.items.map((item, iIdx) => (
                <TouchableOpacity
                  key={item.id}
                  style={[
                    styles.menuItem,
                    iIdx === section.items.length - 1 && styles.menuItemLast,
                  ]}
                  onPress={item.onPress}
                  activeOpacity={0.7}
                >
                  <View style={styles.menuItemLeft}>
                    <View style={styles.menuIconBg}>
                      <Ionicons name={item.icon} size={20} color={colors.primary} />
                    </View>
                    <View style={styles.menuLabelWrapper}>
                      <Text style={styles.menuItemLabel}>{item.label}</Text>
                      {item.subtitle && (
                        <Text style={styles.menuItemSubtitle}>{item.subtitle}</Text>
                      )}
                    </View>
                  </View>

                  <View style={styles.menuItemRight}>
                    {item.badge && (
                      <View style={styles.itemBadge}>
                        <Text style={styles.itemBadgeText}>{item.badge}</Text>
                      </View>
                    )}
                    <Ionicons
                      name="chevron-forward"
                      size={18}
                      color={colors.textMuted}
                    />
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ))}

        {/* Log Out Button */}
        <TouchableOpacity
          style={styles.logoutBtn}
          onPress={handleLogout}
          activeOpacity={0.7}
        >
          <Ionicons name="log-out-outline" size={20} color={colors.danger} />
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },
  userCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    marginBottom: 16,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.surfaceAlt,
  },
  userInfo: {
    marginLeft: 14,
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 2,
  },
  userName: {
    fontSize: typography.sizes.base,
    fontWeight: typography.weights.bold,
    color: colors.textPrimary,
  },
  userEmail: {
    fontSize: typography.sizes.xs,
    color: colors.textSecondary,
    marginTop: 2,
  },
  memberSince: {
    fontSize: 10,
    color: colors.textMuted,
    marginTop: 2,
  },
  statsCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: colors.surface,
    borderRadius: 14,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    marginBottom: 20,
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statDivider: {
    width: 1,
    height: 24,
    backgroundColor: colors.cardBorder,
  },
  statNumber: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.bold,
    color: colors.primary,
  },
  statLabel: {
    fontSize: 11,
    color: colors.textSecondary,
    marginTop: 2,
  },
  menuSection: {
    marginBottom: 20,
  },
  menuSectionTitle: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.bold,
    color: colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 8,
    marginLeft: 4,
  },
  menuGroup: {
    backgroundColor: colors.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.cardBorder,
  },
  menuItemLast: {
    borderBottomWidth: 0,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  menuIconBg: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  menuLabelWrapper: {
    flex: 1,
  },
  menuItemLabel: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.medium,
    color: colors.textPrimary,
  },
  menuItemSubtitle: {
    fontSize: 11,
    color: colors.textSecondary,
    marginTop: 2,
  },
  menuItemRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  itemBadge: {
    backgroundColor: colors.primaryLight,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  itemBadgeText: {
    fontSize: 11,
    fontWeight: typography.weights.bold,
    color: colors.primary,
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.dangerLight,
    paddingVertical: 14,
    borderRadius: 12,
    gap: 8,
    marginTop: 8,
  },
  logoutText: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.bold,
    color: colors.danger,
  },
});
