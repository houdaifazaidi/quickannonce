import { createSlice, createSelector } from '@reduxjs/toolkit';

const initialState = {
  items: JSON.parse(localStorage.getItem('ads')) || [
    { id: '1', titre: 'iPhone 15 Pro', description: 'Comme neuf', prix: 950, categorieId: 'Électronique', userId: '2', etat: 'acceptee', datePoster: new Date().toISOString(), image: null, ville: 'Paris' },
    { id: '2', titre: 'Velo Route', description: 'Carbone', prix: 1200, categorieId: 'Loisirs', userId: '2', etat: 'en attente', datePoster: new Date().toISOString(), image: null, ville: 'Lyon' }
  ],
  filters: { keyword: '', category: '', minPrice: 0, maxPrice: 1000000, city: '' }
};

const adsSlice = createSlice({
  name: 'ads',
  initialState,
  reducers: {
    addAnnonce: (state, action) => {
      state.items.push({ ...action.payload, id: Date.now().toString(), etat: 'en attente' });
      localStorage.setItem('ads', JSON.stringify(state.items));
    },
    updateEtat: (state, action) => {
      const ad = state.items.find(a => a.id === action.payload.id);
      if (ad) ad.etat = action.payload.etat;
      localStorage.setItem('ads', JSON.stringify(state.items));
    },
    updateAnnonce: (state, action) => {
      const ad = state.items.find(a => a.id === action.payload.id);
      if (ad) {
        Object.assign(ad, action.payload);
        ad.etat = 'en attente'; // Reset to waiting for admin approval
      }
      localStorage.setItem('ads', JSON.stringify(state.items));
    },
    deleteAnnonce: (state, action) => {
      state.items = state.items.filter(ad => ad.id !== action.payload);
      localStorage.setItem('ads', JSON.stringify(state.items));
    },
    // US6: Cascade delete ads for a specific user
    deleteAnnoncesByUser: (state, action) => {
      state.items = state.items.filter(ad => ad.userId !== action.payload);
      localStorage.setItem('ads', JSON.stringify(state.items));
    },
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    }
  }
});

export const { addAnnonce, updateEtat, updateAnnonce, deleteAnnonce, deleteAnnoncesByUser, setFilters } = adsSlice.actions;

// Memoized selectors
const selectAdsItems = (state) => state.ads.items;
const selectAdsFilters = (state) => state.ads.filters;

export const selectFilteredAds = createSelector(
  [selectAdsItems, selectAdsFilters],
  (items, filters) => {
    return items.filter(ad => 
      ad.titre.toLowerCase().includes(filters.keyword.toLowerCase()) &&
      (filters.category === '' || ad.categorieId === filters.category) &&
      (filters.city === '' || ad.ville.toLowerCase().includes(filters.city)) &&
      ad.prix >= filters.minPrice && ad.prix <= filters.maxPrice
    );
  }
);

export const selectRefusedAds = createSelector(
  [selectAdsItems],
  (items) => items.filter(a => a.etat === 'refusee')
);

export const selectAcceptedAds = createSelector(
  [selectAdsItems],
  (items) => items.filter(a => a.etat === 'acceptee')
);

export default adsSlice.reducer;