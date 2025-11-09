/**
 * Local Storage Utilities
 * Handles persistent storage of settings and cached data
 */

class StorageManager {
  constructor() {
    this.prefix = 'github-stars-wiki_';
  }

  /**
   * Set an item in localStorage
   */
  set(key, value) {
    try {
      const item = {
        data: value,
        timestamp: Date.now(),
        version: '1.0.0'
      };
      localStorage.setItem(this.prefix + key, JSON.stringify(item));
    } catch (error) {
      console.warn('Failed to save to localStorage:', error);
      throw new Error('Storage quota exceeded. Please clear some data.');
    }
  }

  /**
   * Get an item from localStorage
   */
  get(key, defaultValue = null) {
    try {
      const item = localStorage.getItem(this.prefix + key);
      if (!item) return defaultValue;

      const parsed = JSON.parse(item);
      return parsed.data;
    } catch (error) {
      console.warn('Failed to read from localStorage:', error);
      return defaultValue;
    }
  }

  /**
   * Remove an item from localStorage
   */
  remove(key) {
    try {
      localStorage.removeItem(this.prefix + key);
    } catch (error) {
      console.warn('Failed to remove from localStorage:', error);
    }
  }

  /**
   * Clear all app data from localStorage
   */
  clear() {
    try {
      const keys = Object.keys(localStorage);
      keys.forEach(key => {
        if (key.startsWith(this.prefix)) {
          localStorage.removeItem(key);
        }
      });
    } catch (error) {
      console.warn('Failed to clear localStorage:', error);
    }
  }

  /**
   * Get storage usage statistics
   */
  getStorageStats() {
    try {
      const keys = Object.keys(localStorage).filter(key => 
        key.startsWith(this.prefix)
      );
      
      let totalSize = 0;
      const items = [];

      keys.forEach(key => {
        const value = localStorage.getItem(key);
        const size = new Blob([value]).size;
        totalSize += size;
        
        try {
          const parsed = JSON.parse(value);
          items.push({
            key: key.replace(this.prefix, ''),
            size,
            timestamp: parsed.timestamp,
            data: parsed.data
          });
        } catch (e) {
          items.push({
            key: key.replace(this.prefix, ''),
            size,
            timestamp: Date.now(),
            data: null
          });
        }
      });

      return {
        totalItems: keys.length,
        totalSize,
        items: items.sort((a, b) => b.timestamp - a.timestamp)
      };
    } catch (error) {
      console.warn('Failed to get storage stats:', error);
      return {
        totalItems: 0,
        totalSize: 0,
        items: []
      };
    }
  }

  /**
   * Export all data as JSON
   */
  exportData() {
    try {
      const data = {};
      const keys = Object.keys(localStorage).filter(key => 
        key.startsWith(this.prefix)
      );

      keys.forEach(key => {
        const cleanKey = key.replace(this.prefix, '');
        data[cleanKey] = this.get(cleanKey);
      });

      return {
        version: '1.0.0',
        exportDate: new Date().toISOString(),
        data
      };
    } catch (error) {
      console.error('Failed to export data:', error);
      throw new Error('Failed to export data');
    }
  }

  /**
   * Import data from JSON
   */
  importData(importedData) {
    try {
      if (!importedData || !importedData.data) {
        throw new Error('Invalid import data format');
      }

      const { data } = importedData;
      
      Object.keys(data).forEach(key => {
        this.set(key, data[key]);
      });

      return {
        imported: Object.keys(data).length,
        success: true
      };
    } catch (error) {
      console.error('Failed to import data:', error);
      throw new Error('Failed to import data: ' + error.message);
    }
  }
}

export default StorageManager;