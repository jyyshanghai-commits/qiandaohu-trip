Page({
  data: {
    attractions: [
      {
        id: 1,
        name: '千岛湖中心湖区',
        description: '千岛湖的核心景区，包含梅峰观岛、龙山岛、锁岛等主要景点，可乘船游览，欣赏千岛湖的壮美景色。',
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
        duration: '4-5小时',
        price: '门票+船票 150元起',
        rank: 1
      },
      {
        id: 2,
        name: '梅峰观岛',
        description: '千岛湖最高观景点，登顶可俯瞰300余座岛屿，是观赏千岛湖全景的最佳位置，有"不上梅峰观群岛，不识千岛真面目"之说。',
        image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800',
        duration: '1-2小时',
        price: '包含在中心湖区门票内',
        rank: 2
      },
      {
        id: 3,
        name: '千岛湖大桥',
        description: '横跨千岛湖的标志性建筑，是观赏湖景和拍摄日落的绝佳地点，夜晚灯光璀璨，美不胜收。',
        image: 'https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=800',
        duration: '30分钟-1小时',
        price: '免费',
        rank: 3
      },
      {
        id: 4,
        name: '森林氧吧',
        description: '拥有华东地区最大的原始森林，负氧离子含量极高，是徒步、吸氧、亲近自然的理想去处。',
        image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800',
        duration: '2-3小时',
        price: '门票 60元',
        rank: 4
      }
    ],
    
    transportOptions: [
      {
        id: 1,
        icon: '🚗',
        title: '自驾',
        details: '上海 → 千岛湖 约300公里',
        tips: '沪昆高速 → 杭新景高速，约3.5-4小时',
        badge: '推荐',
        color: 'linear-gradient(135deg, #57c5b6 0%, #159895 100%)'
      },
      {
        id: 2,
        icon: '🚌',
        title: '大巴',
        details: '上海南站 → 千岛湖汽车站',
        tips: '每天多班次，约4.5小时，票价120元',
        badge: '经济',
        color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
      },
      {
        id: 3,
        icon: '🚄',
        title: '高铁+大巴',
        details: '上海虹桥 → 杭州东 → 千岛湖',
        tips: '高铁1小时+大巴2小时，灵活便捷',
        badge: '快捷',
        color: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
      }
    ],
    
    schedule: [
      {
        id: 1,
        day: 'Day 1',
        activities: [
          { time: '07:00', content: '上海出发，自驾前往千岛湖' },
          { time: '11:00', content: '抵达千岛湖，入住酒店，享用午餐' },
          { time: '13:30', content: '游览千岛湖中心湖区（梅峰观岛、龙山岛等）' },
          { time: '18:00', content: '千岛湖大桥观赏日落' },
          { time: '19:00', content: '品尝当地特色晚餐，休息' }
        ]
      },
      {
        id: 2,
        day: 'Day 2',
        activities: [
          { time: '08:00', content: '酒店早餐，前往森林氧吧' },
          { time: '09:00', content: '森林氧吧徒步，呼吸新鲜空气' },
          { time: '12:00', content: '返回镇区，享用午餐' },
          { time: '14:00', content: '购买特产，自由活动' },
          { time: '16:00', content: '启程返回上海' },
          { time: '20:00', content: '抵达上海，结束愉快旅程' }
        ]
      }
    ],
    
    foods: [
      {
        id: 1,
        emoji: '🐟',
        name: '千岛湖有机鱼头',
        description: '千岛湖招牌美食，选用野生有机鱼，肉质鲜嫩，汤汁浓郁',
        tags: ['必吃', '当地特色'],
        price: '¥128起'
      },
      {
        id: 2,
        emoji: '🦐',
        name: '白虾',
        description: '千岛湖野生白虾，清甜可口，营养丰富',
        tags: ['新鲜', '高蛋白'],
        price: '¥68起'
      },
      {
        id: 3,
        emoji: '🥬',
        name: '野菜',
        description: '当地时令野菜，清爽健康，品尝山野之味',
        tags: ['健康', '时令'],
        price: '¥28起'
      },
      {
        id: 4,
        emoji: '🍲',
        name: '农家土鸡煲',
        description: '散养土鸡，肉质紧实，滋补养生',
        tags: ['滋补', '农家'],
        price: '¥98起'
      },
      {
        id: 5,
        emoji: '🍵',
        name: '千岛玉叶茶',
        description: '千岛湖特产绿茶，清香回甘，伴手礼首选',
        tags: ['特产', '伴手礼'],
        price: '¥50起'
      }
    ],
    
    tips: [
      '最佳旅游季节：春季（3-5月）和秋季（9-11月），气候宜人',
      '建议提前预订酒店和景区门票，旺季价格会有浮动',
      '千岛湖水质优良，可直接饮用，建议自带水杯',
      '自驾游客注意山路弯道较多，谨慎驾驶',
      '景区内消费较高，可自带一些零食和水',
      '记得带好防晒用品和驱蚊液'
    ]
  },

  onLoad() {
    console.log('千岛湖两日游攻略页面加载完成')
  },

  onShow() {
    console.log('页面显示')
  },

  onAttractionTap(e) {
    const item = e.currentTarget.dataset.item
    wx.showModal({
      title: item.name,
      content: `${item.description}\n\n游览时间：${item.duration}\n价格：${item.price}`,
      showCancel: false,
      confirmText: '知道了'
    })
  },

  onFoodTap(e) {
    const item = e.currentTarget.dataset.item
    wx.showModal({
      title: item.name,
      content: `${item.description}\n\n参考价格：${item.price}`,
      showCancel: false,
      confirmText: '知道了'
    })
  },

  onShareAppMessage() {
    return {
      title: '千岛湖两日游攻略 - 山水之间，诗意栖居',
      path: '/pages/index/index',
      imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
      success: function(res) {
        wx.showToast({
          title: '分享成功',
          icon: 'success',
          duration: 2000
        })
      },
      fail: function(res) {
        console.log('分享失败', res)
      }
    }
  },

  onShareTimeline() {
    return {
      title: '千岛湖两日游攻略 - 上海出发周末游',
      query: '',
      imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
      success: function(res) {
        wx.showToast({
          title: '分享成功',
          icon: 'success',
          duration: 2000
        })
      },
      fail: function(res) {
        console.log('分享到朋友圈失败', res)
      }
    }
  }
})
