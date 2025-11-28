const { DataTypes } = require('sequelize')
const sequelize = require('../config/database')
const Favorite = sequelize.define('Favorite', {
  id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
  userId: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false },
  itemId: { type: DataTypes.STRING, allowNull: false },
  itemType: { type: DataTypes.STRING, defaultValue: 'item' }
}, {
  tableName: 'favorites',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at'
})
module.exports = Favorite
