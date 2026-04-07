'use client'

import { useState } from 'react'
import { Settings, Bell, Key, Database } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'

const settingsSections = [
  { id: 'general', name: '通用设置', icon: Settings },
  { id: 'notification', name: '消息通知', icon: Bell },
  { id: 'security', name: '安全设置', icon: Key },
  { id: 'storage', name: '存储配置', icon: Database },
]

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState('general')

  return (
    <div className="flex gap-6">
      {/* 左侧导航 */}
      <div className="w-64 shrink-0">
        <nav className="space-y-1">
          {settingsSections.map((section) => {
            const Icon = section.icon
            return (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={cn(
                  'w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors',
                  activeSection === section.id
                    ? 'bg-primary/10 text-primary font-medium'
                    : 'text-text-secondary hover:bg-primary/5 hover:text-foreground'
                )}
              >
                <Icon className="h-4 w-4" />
                {section.name}
              </button>
            )
          })}
        </nav>
      </div>

      {/* 右侧内容 */}
      <div className="flex-1">
        {activeSection === 'general' && (
          <Card>
            <CardHeader>
              <CardTitle>通用设置</CardTitle>
              <CardDescription>系统通用配置选项</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="appName">系统名称</Label>
                <Input id="appName" defaultValue="CortexHub" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="maxUpload">最大上传文件大小 (MB)</Label>
                <Input id="maxUpload" type="number" defaultValue="50" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="sessionTimeout">会话超时时间 (分钟)</Label>
                <Input id="sessionTimeout" type="number" defaultValue="30" />
              </div>
              <Button>保存设置</Button>
            </CardContent>
          </Card>
        )}

        {activeSection === 'notification' && (
          <Card>
            <CardHeader>
              <CardTitle>消息通知</CardTitle>
              <CardDescription>配置系统通知和提醒</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Pipeline 失败通知</Label>
                  <p className="text-sm text-text-secondary">Pipeline 执行失败时发送邮件通知</p>
                </div>
                <input type="checkbox" defaultChecked className="toggle" />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label>模型异常告警</Label>
                  <p className="text-sm text-text-secondary">模型调用异常时发送告警</p>
                </div>
                <input type="checkbox" defaultChecked className="toggle" />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label>新用户注册通知</Label>
                  <p className="text-sm text-text-secondary">有新用户注册时通知管理员</p>
                </div>
                <input type="checkbox" className="toggle" />
              </div>
              <Button>保存设置</Button>
            </CardContent>
          </Card>
        )}

        {activeSection === 'security' && (
          <Card>
            <CardHeader>
              <CardTitle>安全设置</CardTitle>
              <CardDescription>配置系统安全选项</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="passwordMin">密码最小长度</Label>
                <Input id="passwordMin" type="number" defaultValue="8" />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label>强制双因素认证</Label>
                  <p className="text-sm text-text-secondary">要求所有管理员启用双因素认证</p>
                </div>
                <input type="checkbox" className="toggle" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="loginLimit">登录失败锁定次数</Label>
                <Input id="loginLimit" type="number" defaultValue="5" />
              </div>
              <Button>保存设置</Button>
            </CardContent>
          </Card>
        )}

        {activeSection === 'storage' && (
          <Card>
            <CardHeader>
              <CardTitle>存储配置</CardTitle>
              <CardDescription>配置文档存储方式</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="storageType">存储类型</Label>
                <select id="storageType" className="w-full h-10 px-3 rounded-lg border border-border bg-background text-sm">
                  <option value="s3">S3 兼容存储</option>
                  <option value="local">本地存储</option>
                  <option value="oss">阿里云 OSS</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="bucket">Bucket 名称</Label>
                <Input id="bucket" placeholder="my-bucket" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="endpoint">Endpoint</Label>
                <Input id="endpoint" placeholder="https://s3.amazonaws.com" />
              </div>
              <Button>保存设置</Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}