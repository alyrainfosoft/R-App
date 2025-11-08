import { StyleSheet } from "react-native";
import { COLORS, FF, FS, } from "../../../constants";

const HomeStyles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        paddingTop: 40,
        paddingHorizontal: 16,
        marginBottom: 20,
    },
    greeting: {
        fontSize: FS.FS22,
        color: COLORS.BLACK,
        fontFamily: FF[500],
    },
    welcomeText: {
        fontSize: FS.FS16,
        color: COLORS.GREY_TEXT,
        fontFamily: FF[400],
        marginTop: 8,
        letterSpacing: 0.1,
    },
    statsContainer: {
        flexDirection: 'row',
        paddingHorizontal: 16,
        marginBottom: 20,
    },
    statsCard: {
        flex: 1,
        backgroundColor: COLORS.WHITE || '#FFFFFF',
        borderRadius: 8,
        padding: 16,
        borderLeftWidth: 4,
        marginHorizontal: 6,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    statsContent: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    statsIcon: {
        fontSize: 24,
        marginRight: 12,
    },
    statsTextContainer: {
        flex: 1,
    },
    statsValue: {
        fontSize: FS.FS18,
        fontFamily: FF[600],
        color: COLORS.BLACK,
        marginBottom: 4,
    },
    statsTitle: {
        fontSize: FS.FS12,
        fontFamily: FF[400],
        color: COLORS.GREY_TEXT,
    },
    section: {
        paddingHorizontal: 16,
        marginBottom: 24,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    sectionTitle: {
        fontSize: FS.FS18,
        fontFamily: FF[600],
        color: COLORS.BLACK,
    },
    viewAllText: {
        fontSize: FS.FS14,
        fontFamily: FF[500],
        color: '#2563EB',
    },
    menuItem: {
        alignItems: 'center',
        paddingVertical: 10,
        width: '33%',
        alignContent:'center',
    },
    menuIcon: {
        height: 70,
        width: 70,
    },
    menuLabel: {
        fontSize: FS.FS12,
        fontFamily: FF[500],
        color: COLORS.BLACK,
        marginTop: 8
    },
    menuGrid: {
        paddingBottom: 10,
    },
    recentItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: COLORS.WHITE || '#FFFFFF',
        padding: 12,
        borderRadius: 8,
        marginBottom: 8,
        borderWidth: 1,
        borderColor: '#E5E7EB',
    },
    recentItemContent: {
        flex: 1,
    },
    recentItemTitle: {
        fontSize: FS.FS14,
        fontFamily: FF[500],
        color: COLORS.BLACK,
        marginBottom: 4,
    },
    recentItemSubtitle: {
        fontSize: FS.FS12,
        fontFamily: FF[400],
        color: COLORS.GREY_TEXT,
    },
    statusBadge: {
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 12,
    },
    statusActive: {
        backgroundColor: '#D1FAE5',
    },
    statusInactive: {
        backgroundColor: '#FEE2E2',
    },
    statusText: {
        fontSize: FS.FS10,
        fontFamily: FF[500],
        color: '#065F46',
        textTransform: 'capitalize',
    },
    profileCard: {
        backgroundColor: COLORS.WHITE || '#FFFFFF',
        borderRadius: 8,
        padding: 16,
        borderWidth: 1,
        borderColor: '#E5E7EB',
    },
    profileItem: {
        marginBottom: 12,
    },
    profileLabel: {
        fontSize: FS.FS12,
        fontFamily: FF[400],
        color: COLORS.GREY_TEXT,
        marginBottom: 4,
    },
    profileValue: {
        fontSize: FS.FS14,
        fontFamily: FF[500],
        color: COLORS.BLACK,
    },
    // Sidebar Layout Styles
    layoutContainer: {
        flex: 1,
        flexDirection: 'row',
        backgroundColor: COLORS.WHITE,
    },
    mainContent: {
        flex: 1,
        backgroundColor: COLORS.WHITE,
    },
    topHeader: {
        backgroundColor: COLORS.WHITE,
        paddingHorizontal: 24,
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#E5E7EB',
        flexDirection: 'row',
        justifyContent: 'flex-end',
        alignItems: 'center',
    },
    headerRight: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    userInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        marginLeft: 12,
    },
    avatarContainer: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: '#3B82F6',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 8,
    },
    avatarText: {
        fontSize: FS.FS14,
        fontFamily: FF[600],
        color: COLORS.WHITE,
    },
    agencyName: {
        fontSize: FS.FS14,
        fontFamily: FF[500],
        color: COLORS.BLACK_TEXT,
    },
    contentContainer: {
        padding: 24,
    },
    dashboardTitle: {
        fontSize: FS.FS28,
        fontFamily: FF[700],
        color: COLORS.BLACK_TEXT,
        marginBottom: 24,
    },
    // Summary Cards Styles
    summaryCard: {
        flex: 1,
        backgroundColor: COLORS.WHITE,
        borderRadius: 8,
        borderWidth: 1,
        padding: 16,
        marginHorizontal: 8,
        flexDirection: 'row',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    cardIcon: {
        width: 48,
        height: 48,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    cardIconText: {
        fontSize: 24,
    },
    cardContent: {
        flex: 1,
    },
    cardLabel: {
        fontSize: FS.FS12,
        fontFamily: FF[400],
        color: COLORS.GREY_TEXT,
        marginBottom: 4,
    },
    cardValue: {
        fontSize: FS.FS20,
        fontFamily: FF[600],
        color: COLORS.BLACK_TEXT,
    },
    // Table Styles
    tableSection: {
        marginTop: 32,
    },
    tableTitle: {
        fontSize: FS.FS18,
        fontFamily: FF[600],
        color: COLORS.BLACK_TEXT,
        marginBottom: 16,
    },
    tableContainer: {
        backgroundColor: COLORS.WHITE,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#E5E7EB',
        overflow: 'hidden',
    },
    tableHeader: {
        flexDirection: 'row',
        backgroundColor: '#F9FAFB',
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#E5E7EB',
    },
    tableHeaderText: {
        fontSize: FS.FS12,
        fontFamily: FF[600],
        color: COLORS.GREY_TEXT,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    tableRow: {
        flexDirection: 'row',
        paddingVertical: 14,
        paddingHorizontal: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#F3F4F6',
        alignItems: 'center',
    },
    tableCell: {
        fontSize: FS.FS14,
        fontFamily: FF[400],
        color: COLORS.BLACK_TEXT,
    },
    tableCellContainer: {
        justifyContent: 'center',
    },
    statusBadgeText: {
        fontSize: FS.FS12,
        fontFamily: FF[500],
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
        overflow: 'hidden',
    },
});

export default HomeStyles;