import React, { useMemo, useState } from 'react';
import {
  View,
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { homeStyles } from '../homeStyles';
import colors from '../../../themes/colors';
import {HeaderScreen}
    from '../../../utilitys/navigation/header/screen/headerScreen';
import { SearchBar } from '../../../utilitys/navigation/search/screen/searchBar';
import { LocalisationScreen } from '../../../utilitys/navigation/locatisation/screen/localisationScreen';
import { Categories } from '../../categories/screen/categoriesScreen';
import { listCardServices } from '../../../utilitys/Card/services/services';
import CardScreen from '../../../utilitys/Card/screen/cardScreen';
import { MediaResponsive } from '../../../utilitys/mediaQuery/mediaResponsive';
import { Language,LANGUAGES, UI_TEXTS } from '../homePageTranslations';
import { langStyles } from '../langStyles';




const mobileTabs = [
  { label: 'Home', icon: 'home', route: '/' },
  { label: 'Discover', icon: 'search', disabled: true },
  { label: 'Bookings', icon: 'calendar-outline', disabled: true },
  { label: 'Shop', icon: 'cart-outline', disabled: true },
  { label: 'Profile', icon: 'person-outline', route: '/auth/userProfile' },
] as const;

const normalizeSearchText = (value: string) =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

export default function HomePageScreen() {

  const [language, setLanguage] = useState<Language>('fr');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [location, setLocation] = useState('Montréal, QC');
  const [showFilters, setShowFilters] = useState(false);

  const { width, isPhone } = MediaResponsive();
  const sprache = UI_TEXTS[language];
  const currentLangObj =
    LANGUAGES.find((item) => item.code === language) ?? LANGUAGES[0];

  
  const handleCycleLanguage = () => {
    setLanguage((prev) => {
      const idx = LANGUAGES.findIndex((item) => item.code === prev);
      const nextIdx = (idx + 1) % LANGUAGES.length;
      return LANGUAGES[nextIdx].code;
    });
  };  

  const horizontalPadding = isPhone ? 16 : 32;
  const columnGap = 12;
  const columnCount = isPhone
    ? 2
    : Math.max(2, Math.floor((width - horizontalPadding * 2 + columnGap) / 252));
  const cardWidth =
    (width - horizontalPadding * 2 - columnGap * (columnCount - 1)) /
    columnCount;

  const visibleServices = useMemo(() => {
    const categoryLabels: Record<string, string> = {
      all: 'Toutes',
      women: 'Femmes',
      men: 'Hommes',
      children: 'Enfants',
      locks: 'Locks',
      myStyle: 'MyStyle',
    };
    const searchTerms = normalizeSearchText(searchQuery)
      .trim()
      .split(/\s+/)
      .filter(Boolean);


    const selectedLabel = categoryLabels[selectedCategory];

    return listCardServices.filter((service) => {
      const matchesCategory =
        selectedCategory === 'all' ||
        service.category === selectedLabel ||
        service.category === 'Toutes';
      const searchableText = normalizeSearchText(
        `${service.title} ${service.providerName} ${service.category} ${service.price} ${service.duration}`,
      );
      const matchesSearch =
        searchTerms.length === 0 ||
        searchTerms.every((term) => searchableText.includes(term));

      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  const renderCard = (service: (typeof listCardServices)[number], index: number) => (
    <CardScreen
      cardWidth={cardWidth}
      imageHeight={
        isPhone
          ? Math.round(cardWidth * (index % 2 === 0 ? 0.96 : 0.82))
          : Math.round(cardWidth * 0.9)
      }
      compact={isPhone}
      key={service.id}
      service={service}
      onPress={(selectedService) => {
        console.log('Service sélectionné :', selectedService);
      }}
    />
  );





  return (
    <SafeAreaView style={homeStyles.safeArea} edges={['top']}>

      <ScrollView
        style={homeStyles.container}
        contentContainerStyle={[
          homeStyles.content,
          { paddingHorizontal: horizontalPadding },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
        
        {/* Header component with filter button */}
        <HeaderScreen
          imageHeight={54}
          onFilterPress={() => setShowFilters((visible) => !visible)}
        />

        <View style={homeStyles.searchSection}>

          {/* Search bar and location components */}
          <SearchBar
            searchQuery={searchQuery}
            onSearchChange={(text) => {
              setSearchQuery(text);
              if (text.trim()) {
                setSelectedCategory('all');
              }
            }}
            placeholder={sprache.searchPlaceholder}
          />
          
          {!isPhone && (
            <LocalisationScreen location={location} onPress={() => {}} />
          )}
        </View>

       {/* Language selection button */}
        <View style={langStyles.toolbar}>
          <TouchableOpacity
            onPress={handleCycleLanguage}
            activeOpacity={0.75}
            accessibilityRole="button"
            accessibilityLabel={`Change language, current: ${currentLangObj.label}`}
            style={langStyles.button}
          >
            <Ionicons name="language-outline" size={16} color="#B18B54" />
            <Text style={langStyles.buttonText}>{currentLangObj.shortLabel}</Text>
            <Text style={langStyles.subLabel}>· {currentLangObj.label}</Text>
          </TouchableOpacity>
        </View>


        {/*categories   */}
        {(!isPhone || showFilters) && (
          <Categories
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            categories={[
              { id: 'all', label: sprache.categories.all },
              { id: 'women', label: sprache.categories.women },
              { id: 'men', label: sprache.categories.men },
              { id: 'children', label: sprache.categories.children },
              { id: 'locks', label: sprache.categories.locks },
              { id: 'myStyle', label: sprache.categories.myStyle },
            ]}
          />
        )}
        
         {/* Display search results or a message if no results are found */}
        {visibleServices.length === 0 ? (
          <Text style={homeStyles.emptySearchResult}>

            {/* Aucun résultat{searchQuery.trim() ? ` pour « ${searchQuery.trim()} »` : ''}. */}
          {searchQuery.trim()
              ? sprache.noResultsFor(searchQuery.trim())
              : sprache.noResults}
          </Text>
        ) : isPhone ? (

          
          <View style={[homeStyles.masonryGrid, { columnGap }]}>
            {[0, 1].map((column) => (
              <View key={column} style={homeStyles.masonryColumn}>
                {visibleServices
                  .map((service, index) => ({ service, index }))
                  .filter(({ index }) => index % 2 === column)
                  .map(({ service, index }) => renderCard(service, index))}
              </View>
            ))}
          </View>
        ) : (
          <View style={[homeStyles.gridContainer, { columnGap }]}>
            {visibleServices.map(renderCard)}
          </View>
        )}
      </ScrollView>


      {isPhone && (
        <SafeAreaView
          style={homeStyles.bottomNavigation}
          edges={['bottom']}
        >
          <View style={homeStyles.bottomNavigationItems}>
            {mobileTabs.map((tab) => {
              const isActive = tab.label === 'Home';
              const color = isActive ? '#B18B54' : colors.grayText;

              return (


                <TouchableOpacity
                  key={tab.label}
                  accessibilityRole="button"
                  accessibilityLabel={tab.label}
                  accessibilityState={{ disabled: 'disabled' in tab && tab.disabled }}
                  disabled={'disabled' in tab && tab.disabled}
                  onPress={() => {
                    if ('route' in tab) {
                      router.push(tab.route);
                    }
                  }}
                  style={homeStyles.navigationItem}
                >
                  {/* Icon for the tab in Bottom Navigation */}
                  <Ionicons
                    name={tab.icon}
                    size={20}
                    color={color}
                  />

                  {/*  */}
                  <Text
                    style={[
                      homeStyles.navigationLabel,
                      isActive && homeStyles.navigationLabelActive,
                    ]}
                  >
                    {/* {tab.label} */}
                    {sprache.tabs[tab.label]}
                  </Text>
                </TouchableOpacity>
              
            
            );
            })}
          </View>
        </SafeAreaView>
      )}
    </SafeAreaView>
  );
}