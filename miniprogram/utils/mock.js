const currentUser = {
  id: 'u005',
  openid: 'mock-openid-hope',
  nickname: 'hope',
  role: 'organizer',
  tag: '摄影社成员',
  organization: '中山大学 · 校园创作计划',
  avatar: '/assets/camera-avatar.svg'
}

const users = [
  { id: 'u001', nickname: '张子墨', tag: '参与者', avatar: '/assets/camera-avatar.svg' },
  { id: 'u002', nickname: '王思远', tag: '参与者', avatar: '/assets/camera-avatar.svg' },
  { id: 'u003', nickname: '李欣怡', tag: '参与者', avatar: '/assets/camera-avatar.svg' },
  { id: 'u004', nickname: '陈雨桐', tag: '参与者', avatar: '/assets/camera-avatar.svg' },
  currentUser
]

let activities = [
  {
    id: 'act001',
    title: 'Canon EOS R10 相机漂流',
    cameraModel: 'Canon EOS R10',
    status: 'in_progress',
    location: '东校区图书馆',
    startDate: '2026-05-10',
    endDate: '2026-05-18',
    dateRange: '05.10 - 05.18',
    totalStations: 6,
    currentStation: 3,
    currentUserId: 'u003',
    nextUserId: 'u004',
    nextHandoffTime: '今天 18:00',
    organizer: '光影社',
    organizerId: 'u005',
    coverImage: '/assets/camera-cover.svg',
    distance: '0.3 km',
    joinable: true,
    rules: ['请按时交接相机', '拍摄后上传 1 张代表作品', '请保持设备完好'],
    coordinate: { latitude: 23.0967, longitude: 113.2972 }
  },
  {
    id: 'act002',
    title: 'Sony ZV-E10 天台漂流',
    cameraModel: 'Sony ZV-E10',
    status: 'in_progress',
    location: '艺术楼天台',
    startDate: '2026-05-05',
    endDate: '2026-05-12',
    dateRange: '05.05 - 05.12',
    totalStations: 5,
    currentStation: 4,
    currentUserId: 'u005',
    nextUserId: 'u001',
    nextHandoffTime: '明天 11:00',
    organizer: '校园创作计划',
    organizerId: 'u005',
    coverImage: '/assets/camera-cover.svg',
    distance: '0.6 km',
    joinable: false,
    rules: ['天台拍摄注意安全', '交接前确认镜头盖和电池', '上传 1 张代表作品'],
    coordinate: { latitude: 23.0982, longitude: 113.2949 }
  },
  {
    id: 'act003',
    title: 'Fujifilm X-S20 南校漂流',
    cameraModel: 'Fujifilm X-S20',
    status: 'not_started',
    location: '南校区草坪',
    startDate: '2026-06-08',
    endDate: '2026-06-15',
    dateRange: '06.08 - 06.15',
    totalStations: 8,
    currentStation: 0,
    currentUserId: '',
    nextUserId: 'u002',
    nextHandoffTime: '06.08 09:00',
    organizer: '光影社',
    organizerId: 'u005',
    coverImage: '/assets/camera-cover.svg',
    distance: '1.2 km',
    joinable: true,
    rules: ['活动开始前完成报名', '请按站点顺序传递', '作品需符合校园公共空间规范'],
    coordinate: { latitude: 23.0916, longitude: 113.3011 }
  },
  {
    id: 'act004',
    title: 'Nikon Z fc 老校门漂流',
    cameraModel: 'Nikon Z fc',
    status: 'not_started',
    location: '老校门',
    startDate: '2026-06-12',
    endDate: '2026-06-20',
    dateRange: '06.12 - 06.20',
    totalStations: 6,
    currentStation: 0,
    currentUserId: '',
    nextUserId: 'u003',
    nextHandoffTime: '06.12 10:00',
    organizer: '光影社',
    organizerId: 'u005',
    coverImage: '/assets/camera-cover.svg',
    distance: '1.6 km',
    joinable: true,
    rules: ['请保持设备完好', '请勿删除他人照片', '如遇异常联系组织者'],
    coordinate: { latitude: 23.0945, longitude: 113.2929 }
  },
  {
    id: 'act005',
    title: 'Olympus PEN 期末漂流',
    cameraModel: 'Olympus PEN E-P7',
    status: 'ended',
    location: '东校区教学楼',
    startDate: '2026-04-18',
    endDate: '2026-04-25',
    dateRange: '04.18 - 04.25',
    totalStations: 6,
    currentStation: 6,
    currentUserId: '',
    nextUserId: '',
    nextHandoffTime: '已结束',
    organizer: '校园创作计划',
    organizerId: 'u005',
    coverImage: '/assets/camera-cover.svg',
    distance: '0.8 km',
    joinable: false,
    rules: ['活动已结束', '作品展示保留', '评论仍可互动'],
    coordinate: { latitude: 23.0955, longitude: 113.2991 }
  }
]

let participants = {
  act001: [
    { station: 1, userId: 'u001', name: '张子墨', status: 'completed' },
    { station: 2, userId: 'u002', name: '王思远', status: 'completed' },
    { station: 3, userId: 'u003', name: '李欣怡', status: 'current' },
    { station: 4, userId: 'u004', name: '陈雨桐', status: 'waiting' },
    { station: 5, userId: 'u005', name: 'hope', status: 'waiting' },
    { station: 6, userId: 'u006', name: '林嘉然', status: 'waiting' }
  ],
  act002: [
    { station: 1, userId: 'u001', name: '张子墨', status: 'completed' },
    { station: 2, userId: 'u002', name: '王思远', status: 'completed' },
    { station: 3, userId: 'u003', name: '李欣怡', status: 'completed' },
    { station: 4, userId: 'u005', name: 'hope', status: 'handoff_pending' },
    { station: 5, userId: 'u001', name: '张子墨', status: 'waiting' }
  ],
  act003: [
    { station: 1, userId: 'u002', name: '王思远', status: 'registered' },
    { station: 2, userId: 'u003', name: '李欣怡', status: 'registered' }
  ],
  act004: [
    { station: 1, userId: 'u003', name: '李欣怡', status: 'registered' }
  ],
  act005: [
    { station: 1, userId: 'u001', name: '张子墨', status: 'completed' },
    { station: 2, userId: 'u002', name: '王思远', status: 'completed' }
  ]
}

let works = [
  {
    id: 'work001',
    activityId: 'act001',
    userId: 'u001',
    userName: '张子墨',
    imageUrl: '/assets/work-library.svg',
    title: '图书馆傍晚',
    likeCount: 32,
    commentCount: 8,
    liked: false,
    hidden: false,
    createdAt: '2026-05-10 20:30'
  },
  {
    id: 'work002',
    activityId: 'act001',
    userId: 'u002',
    userName: '王思远',
    imageUrl: '/assets/work-sky.svg',
    title: '蓝色课间',
    likeCount: 28,
    commentCount: 6,
    liked: true,
    hidden: false,
    createdAt: '2026-05-11 18:20'
  },
  {
    id: 'work003',
    activityId: 'act002',
    userId: 'u003',
    userName: '李欣怡',
    imageUrl: '/assets/work-library.svg',
    title: '天台风声',
    likeCount: 24,
    commentCount: 5,
    liked: false,
    hidden: false,
    createdAt: '2026-05-08 19:10'
  }
]

let comments = [
  { id: 'c001', workId: 'work001', userId: 'u005', userName: 'hope', content: '傍晚的光很好看。', createdAt: '05-10 21:00' },
  { id: 'c002', workId: 'work002', userId: 'u001', userName: '张子墨', content: '这个视角像电影截图。', createdAt: '05-11 19:00' }
]

let handoffLogs = [
  {
    id: 'h001',
    activityId: 'act002',
    fromUserId: 'u005',
    toUserId: 'u001',
    status: 'requested',
    createdAt: '2026-05-11 20:00'
  }
]

const notifications = [
  {
    id: 'n001',
    type: 'handoff_due',
    title: '相机即将到交接时间',
    content: '你有相机即将到交接时间，请按时与下一位参与者交接',
    activityId: 'act002'
  },
  {
    id: 'n002',
    type: 'my_turn',
    title: '快轮到你了',
    content: 'Canon EOS R10 当前第 3 站，你是第 5 位，请留意传递提醒',
    activityId: 'act001'
  }
]

const cameras = [
  { id: 'cam001', model: 'Canon EOS R10', kit: '机身、18-45mm 镜头、电池 2 块、读卡器', status: 'drifting' },
  { id: 'cam002', model: 'Sony ZV-E10', kit: '机身、16-50mm 镜头、电池 2 块、腕带', status: 'drifting' },
  { id: 'cam003', model: 'Fujifilm X-S20', kit: '机身、18-55mm 镜头、电池 1 块', status: 'ready' },
  { id: 'cam004', model: 'Nikon Z fc', kit: '机身、28mm 镜头、电池 2 块、复古肩带', status: 'ready' },
  { id: 'cam005', model: 'Olympus PEN E-P7', kit: '机身、14-42mm 镜头、电池 1 块、读卡器', status: 'ready' }
]

function clone(data) {
  return JSON.parse(JSON.stringify(data))
}

function syncActivity(activity) {
  const queue = participants[activity.id] || []
  const stationCount = queue.length || activity.totalStations
  const completedCount = queue.filter((item) => item.status === 'completed').length

  if (activity.status === 'ended' || (queue.length > 0 && completedCount >= stationCount)) {
    activity.status = 'ended'
    activity.currentStation = stationCount
    activity.currentUserId = ''
    activity.nextUserId = ''
    activity.nextHandoffTime = '已结束'
    activity.joinable = false
    queue.forEach((item) => {
      item.status = 'completed'
    })
    return activity
  }

  activity.joinable = queue.length < activity.totalStations
  return activity
}

function withActivityMeta(activity) {
  const queue = participants[activity.id] || []
  return {
    ...activity,
    participantCount: queue.length,
    stationCount: queue.length || activity.totalStations
  }
}

function restartActivity(activity, nextStatus) {
  const queue = participants[activity.id] || []
  const status = nextStatus === 'in_progress' && queue.length ? 'in_progress' : 'not_started'

  activity.status = status
  activity.currentStation = status === 'in_progress' ? 1 : 0
  activity.currentUserId = status === 'in_progress' && queue[0] ? queue[0].userId : ''
  activity.nextUserId = status === 'in_progress' && queue[1] ? queue[1].userId : queue[0] ? queue[0].userId : ''
  activity.nextHandoffTime = activity.nextHandoffTime === '已结束' ? '待设置' : activity.nextHandoffTime || '待设置'
  activity.joinable = queue.length < activity.totalStations

  queue.forEach((item, index) => {
    item.status = status === 'in_progress' && index === 0 ? 'current' : 'registered'
  })

  return activity
}

function syncAllActivities() {
  activities.forEach(syncActivity)
}

function statusCounts() {
  syncAllActivities()
  return {
    not_started: activities.filter((item) => item.status === 'not_started').length,
    in_progress: activities.filter((item) => item.status === 'in_progress').length,
    ended: activities.filter((item) => item.status === 'ended').length
  }
}

function listActivities(params = {}) {
  syncAllActivities()
  const keyword = (params.keyword || '').trim().toLowerCase()
  const status = params.status || ''
  let list = activities
  if (status) {
    list = list.filter((item) => item.status === status)
  }
  if (keyword) {
    list = list.filter((item) => {
      return [item.title, item.cameraModel, item.location, item.status]
        .join(' ')
        .toLowerCase()
        .indexOf(keyword) > -1
    })
  }
  return Promise.resolve({
    stats: statusCounts(),
    activities: clone(list.map(withActivityMeta)),
    recommended: clone(list.filter((item) => item.status !== 'ended').slice(0, 4).map(withActivityMeta))
  })
}

function getActivityDetail({ activityId }) {
  const activity = activities.find((item) => item.id === activityId) || activities[0]
  syncActivity(activity)
  const queue = participants[activity.id] || []
  const myParticipant = queue.find((item) => item.userId === currentUser.id) || null
  const visibleWorks = works.filter((item) => item.activityId === activity.id && !item.hidden)
  return Promise.resolve({
    activity: clone(withActivityMeta(activity)),
    participants: clone(queue),
    myParticipant: clone(myParticipant),
    works: clone(visibleWorks),
    cameras: clone(cameras)
  })
}

function listMyActivities() {
  syncAllActivities()
  const myList = activities
    .map((activity) => {
      const queue = participants[activity.id] || []
      const mine = queue.find((item) => item.userId === currentUser.id)
      if (!mine) return null
      return {
        id: `my-${activity.id}`,
        activityId: activity.id,
        cameraModel: activity.cameraModel,
        location: activity.location,
        dateRange: activity.dateRange,
        currentStation: activity.currentStation,
        userStation: mine.station,
        status: mine.status === 'waiting' ? 'waiting_my_turn' : mine.status,
        nextHandoffTime: activity.nextHandoffTime
      }
    })
    .filter(Boolean)
  return Promise.resolve({
    user: clone(currentUser),
    notifications: clone(notifications),
    activities: clone(myList)
  })
}

function login() {
  return Promise.resolve(clone(currentUser))
}

function joinActivity({ activityId }) {
  const activity = activities.find((item) => item.id === activityId)
  if (!activity) return Promise.reject(new Error('活动不存在'))
  syncActivity(activity)
  if (activity.status === 'ended') return Promise.reject(new Error('活动已结束，不能继续加入'))
  participants[activityId] = participants[activityId] || []
  if (participants[activityId].length >= activity.totalStations) {
    activity.joinable = false
    return Promise.reject(new Error('参与队列已满'))
  }
  const exists = participants[activityId].some((item) => item.userId === currentUser.id)
  if (!exists) {
    participants[activityId].push({
      station: participants[activityId].length + 1,
      userId: currentUser.id,
      name: currentUser.nickname,
      status: activity.status === 'not_started' ? 'registered' : 'waiting'
    })
    activity.totalStations = Math.max(activity.totalStations, participants[activityId].length)
  }
  if (activity.status === 'not_started' && participants[activityId].length > 0) {
    activity.status = 'in_progress'
    activity.currentStation = 1
    participants[activityId].forEach((item, index) => {
      item.status = index === 0 ? 'current' : 'waiting'
    })
    activity.currentUserId = participants[activityId][0].userId
    activity.nextUserId = participants[activityId][1] ? participants[activityId][1].userId : ''
    activity.nextHandoffTime = activity.nextHandoffTime || '待设置'
  }
  syncActivity(activity)
  return getActivityDetail({ activityId })
}

function toggleLike({ workId }) {
  const work = works.find((item) => item.id === workId)
  if (!work) return Promise.reject(new Error('作品不存在'))
  work.liked = !work.liked
  work.likeCount += work.liked ? 1 : -1
  return Promise.resolve(clone(work))
}

function addComment({ workId, content }) {
  const text = (content || '').trim()
  if (!text) return Promise.reject(new Error('评论不能为空'))
  const work = works.find((item) => item.id === workId)
  if (!work) return Promise.reject(new Error('作品不存在'))
  const comment = {
    id: `c${Date.now()}`,
    workId,
    userId: currentUser.id,
    userName: currentUser.nickname,
    content: text,
    createdAt: '刚刚'
  }
  comments.unshift(comment)
  work.commentCount += 1
  return Promise.resolve(clone(comment))
}

function deleteComment({ commentId }) {
  const index = comments.findIndex((item) => item.id === commentId && item.userId === currentUser.id)
  if (index > -1) {
    const [removed] = comments.splice(index, 1)
    const work = works.find((item) => item.id === removed.workId)
    if (work) work.commentCount = Math.max(0, work.commentCount - 1)
  }
  return Promise.resolve({ ok: true })
}

function getWorkDetail({ workId }) {
  const work = works.find((item) => item.id === workId)
  return Promise.resolve({
    work: clone(work),
    comments: clone(comments.filter((item) => item.workId === workId))
  })
}

function requestHandoff({ activityId }) {
  const activity = activities.find((item) => item.id === activityId)
  if (!activity) return Promise.reject(new Error('活动不存在'))
  syncActivity(activity)
  if (activity.status === 'ended') return Promise.reject(new Error('活动已结束'))
  if (activity.status !== 'in_progress') return Promise.reject(new Error('活动尚未开始'))
  const stationCount = (participants[activityId] || []).length || activity.totalStations
  if (activity.currentStation >= stationCount) return Promise.reject(new Error('最后一站完成后请直接确认结束活动'))
  const log = {
    id: `h${Date.now()}`,
    activityId,
    fromUserId: activity.currentUserId || currentUser.id,
    toUserId: activity.nextUserId,
    status: 'requested',
    createdAt: '刚刚'
  }
  handoffLogs.unshift(log)
  const queue = participants[activityId] || []
  const current = queue.find((item) => item.station === activity.currentStation)
  if (current) current.status = 'handoff_pending'
  return Promise.resolve(clone(log))
}

function confirmHandoff({ activityId }) {
  const activity = activities.find((item) => item.id === activityId)
  if (!activity) return Promise.reject(new Error('活动不存在'))
  syncActivity(activity)
  if (activity.status === 'ended') return Promise.reject(new Error('活动已结束，不能继续交接'))
  if (activity.status !== 'in_progress') return Promise.reject(new Error('活动尚未开始'))
  const queue = participants[activityId] || []
  const stationCount = queue.length || activity.totalStations
  const current = queue.find((item) => item.station === activity.currentStation)
  if (current) current.status = 'completed'
  if (activity.currentStation >= stationCount) {
    activity.status = 'ended'
    activity.currentStation = stationCount
    activity.currentUserId = ''
    activity.nextUserId = ''
    activity.nextHandoffTime = '已结束'
    activity.joinable = false
  } else {
    activity.currentStation += 1
  }
  const next = queue.find((item) => item.station === activity.currentStation)
  if (activity.status !== 'ended' && next) {
    next.status = 'current'
    activity.currentUserId = next.userId
    const following = queue.find((item) => item.station === activity.currentStation + 1)
    activity.nextUserId = following ? following.userId : ''
  } else {
    activity.status = 'ended'
    activity.currentStation = stationCount
    activity.currentUserId = ''
    activity.nextUserId = ''
    activity.nextHandoffTime = '已结束'
    activity.joinable = false
  }
  handoffLogs.forEach((log) => {
    if (log.activityId === activityId && log.status === 'requested') log.status = 'confirmed'
  })
  return getActivityDetail({ activityId })
}

function uploadWork({ activityId, title, imageUrl }) {
  const work = {
    id: `work${Date.now()}`,
    activityId,
    userId: currentUser.id,
    userName: currentUser.nickname,
    imageUrl: imageUrl || '/assets/work-sky.svg',
    title: title || '我的代表作品',
    likeCount: 0,
    commentCount: 0,
    liked: false,
    hidden: false,
    createdAt: '刚刚'
  }
  works.unshift(work)
  return Promise.resolve(clone(work))
}

function createActivity(payload) {
  const id = `act${Date.now()}`
  const activity = {
    id,
    title: payload.title || `${payload.cameraModel || '新相机'} 相机漂流`,
    cameraModel: payload.cameraModel || 'Canon EOS R10',
    status: payload.status || 'not_started',
    location: payload.location || '东校区图书馆',
    startDate: payload.startDate || '2026-06-08',
    endDate: payload.endDate || '2026-06-15',
    dateRange: payload.dateRange || '06.08 - 06.15',
    totalStations: Number(payload.totalStations || 6),
    currentStation: 0,
    currentUserId: '',
    nextUserId: '',
    nextHandoffTime: payload.nextHandoffTime || '待设置',
    organizer: '校园创作计划',
    organizerId: currentUser.id,
    coverImage: '/assets/camera-cover.svg',
    distance: '校内',
    joinable: true,
    rules: ['请按时交接相机', '拍摄后上传 1 张代表作品', '请保持设备完好'],
    coordinate: { latitude: 23.0967, longitude: 113.2972 }
  }
  activities.unshift(activity)
  participants[id] = []
  return Promise.resolve(clone(activity))
}

function updateActivity(payload) {
  const activity = activities.find((item) => item.id === payload.id)
  if (!activity) return Promise.reject(new Error('活动不存在'))
  const previousStatus = activity.status
  Object.assign(activity, payload)
  activity.totalStations = Number(activity.totalStations || 0)

  if (previousStatus === 'ended' && payload.status !== 'ended') {
    restartActivity(activity, payload.status)
    return Promise.resolve(clone(activity))
  }

  if (activity.status === 'ended') {
    syncActivity(activity)
    return Promise.resolve(clone(activity))
  }

  activity.joinable = (participants[activity.id] || []).length < activity.totalStations
  return Promise.resolve(clone(activity))
}

function reorderParticipants({ activityId, queue }) {
  participants[activityId] = queue.map((item, index) => ({ ...item, station: index + 1 }))
  return Promise.resolve(clone(participants[activityId]))
}

function moderateContent({ type, id, action }) {
  if (type === 'work') {
    const work = works.find((item) => item.id === id)
    if (work) work.hidden = action === 'hide'
  }
  if (type === 'comment' && action === 'delete') {
    comments = comments.filter((item) => item.id !== id)
  }
  return Promise.resolve({ ok: true })
}

function adminDashboard() {
  if (currentUser.role !== 'organizer') return Promise.reject(new Error('当前是用户视角，不能进入组织者管理'))
  syncAllActivities()
  const enrichedHandoffs = handoffLogs
    .filter((item) => item.status === 'requested')
    .map((log) => {
      const activity = activities.find((item) => item.id === log.activityId)
      const fromUser = users.find((item) => item.id === log.fromUserId)
      const toUser = users.find((item) => item.id === log.toUserId)
      return {
        ...log,
        activityTitle: activity ? activity.title : '未知活动',
        fromName: fromUser ? fromUser.nickname : '当前持有人',
        toName: toUser ? toUser.nickname : '下一位'
      }
    })
  return Promise.resolve({
    user: clone(currentUser),
    activities: clone(activities.filter((item) => item.organizerId === currentUser.id).map(withActivityMeta)),
    cameras: clone(cameras),
    pendingHandoffs: clone(enrichedHandoffs),
    works: clone(works)
  })
}

function switchRole({ role }) {
  currentUser.role = role === 'organizer' ? 'organizer' : 'participant'
  currentUser.tag = currentUser.role === 'organizer' ? '摄影社管理员' : '摄影社成员'
  return Promise.resolve(clone(currentUser))
}

module.exports = {
  login,
  listActivities,
  getActivityDetail,
  listMyActivities,
  joinActivity,
  toggleLike,
  addComment,
  deleteComment,
  getWorkDetail,
  requestHandoff,
  confirmHandoff,
  uploadWork,
  createActivity,
  updateActivity,
  reorderParticipants,
  moderateContent,
  adminDashboard,
  switchRole
}
