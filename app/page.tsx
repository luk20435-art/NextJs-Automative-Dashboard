"use client"

import { useState, useEffect } from "react"
import { AlertTriangle, Thermometer, Gauge, Fuel, Wrench, Activity, TrendingUp, AlertCircle } from "lucide-react"

// Mock data generator functions
const generateEngineData = () => ({
  rpm: Math.floor(Math.random() * 3000) + 1000,
  temperature: Math.floor(Math.random() * 40) + 70,
  isOverheating: Math.random() > 0.8,
})

const generateBrakeData = () => ({
  pressure: Math.floor(Math.random() * 100) + 50,
  padWear: Math.floor(Math.random() * 100),
  isWearCritical: Math.random() > 0.7,
})

const generateFuelData = () => ({
  level: Math.floor(Math.random() * 100),
  consumption: (Math.random() * 5 + 8).toFixed(1),
  ecoMode: Math.random() > 0.5,
})

const generateManufacturingData = () => ({
  sensorStatus: Math.random() > 0.8 ? "Error" : "Normal",
  faultCodes: ["P0301", "P0420", "P0171"].filter(() => Math.random() > 0.7),
  bottleneckCount: Math.floor(Math.random() * 10),
  errorTrend: Math.floor(Math.random() * 20),
})

export default function Dashboard() {
  const [engineData, setEngineData] = useState(generateEngineData())
  const [brakeData, setBrakeData] = useState(generateBrakeData())
  const [fuelData, setFuelData] = useState(generateFuelData())
  const [manufacturingData, setManufacturingData] = useState(generateManufacturingData())

  // Update data every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setEngineData(generateEngineData())
      setBrakeData(generateBrakeData())
      setFuelData(generateFuelData())
      setManufacturingData(generateManufacturingData())
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-vh-100 bg-light">
      {/* Header */}
      <nav className="navbar navbar-dark bg-dark shadow-sm">
        <div className="container-fluid">
          <span className="navbar-brand mb-0 h1">
            <Activity className="me-2" size={24} />
            Automotive Dashboard
          </span>
          <span className="badge bg-success">Live Data</span>
        </div>
      </nav>

      <div className="container-fluid py-4">
        <div className="row g-4">
          {/* Engine Zone */}
          <div className="col-lg-6">
            <div className="card h-100 border-0 shadow-sm">
              <div className="card-header bg-primary text-white">
                <h5 className="card-title mb-0">
                  <Thermometer className="me-2" size={20} />
                  Engine Zone – พื้นฐานระบบเครื่องยนต์
                </h5>
              </div>
              <div className="card-body">
                <div className="row g-3">
                  <div className="col-md-6">
                    <div className="d-flex align-items-center p-3 bg-light rounded">
                      <Gauge className="text-primary me-3" size={32} />
                      <div>
                        <h6 className="mb-1">Engine RPM</h6>
                        <h4 className="mb-0 text-primary">{engineData.rpm.toLocaleString()}</h4>
                        <small className="text-muted">รอบ/นาที</small>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="d-flex align-items-center p-3 bg-light rounded">
                      <Thermometer
                        className={`me-3 ${engineData.temperature > 100 ? "text-danger" : "text-success"}`}
                        size={32}
                      />
                      <div>
                        <h6 className="mb-1">Temperature</h6>
                        <h4 className={`mb-0 ${engineData.temperature > 100 ? "text-danger" : "text-success"}`}>
                          {engineData.temperature}°C
                        </h4>
                        <small className="text-muted">อุณหภูมิเครื่องยนต์</small>
                      </div>
                    </div>
                  </div>
                </div>

                {engineData.isOverheating && (
                  <div className="alert alert-danger mt-3" role="alert">
                    <AlertTriangle className="me-2" size={20} />
                    <strong>Overheat Warning!</strong> เครื่องยนต์ร้อนเกินไป กรุณาตรวจสอบระบบหล่อเย็น
                  </div>
                )}

                <div className="mt-3">
                  <small className="text-muted">📌 เชื่อมโยงกับ: วิศวกรรมเครื่องกล, ยานยนต์, ระบบวิเคราะห์ IT</small>
                </div>
              </div>
            </div>
          </div>

          {/* Brake & Safety Zone */}
          <div className="col-lg-6">
            <div className="card h-100 border-0 shadow-sm">
              <div className="card-header bg-warning text-dark">
                <h5 className="card-title mb-0">
                  <AlertCircle className="me-2" size={20} />
                  Brake & Safety Zone – ระบบเบรกและความปลอดภัย
                </h5>
              </div>
              <div className="card-body">
                <div className="row g-3">
                  <div className="col-md-6">
                    <div className="d-flex align-items-center p-3 bg-light rounded">
                      <div className="me-3">
                        <div
                          className="bg-warning rounded-circle d-flex align-items-center justify-content-center"
                          style={{ width: "40px", height: "40px" }}
                        >
                          <span className="text-dark fw-bold">P</span>
                        </div>
                      </div>
                      <div>
                        <h6 className="mb-1">Brake Pressure</h6>
                        <h4 className="mb-0 text-warning">{brakeData.pressure}</h4>
                        <small className="text-muted">PSI</small>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="d-flex align-items-center p-3 bg-light rounded">
                      <div className="me-3">
                        <div
                          className={`rounded-circle d-flex align-items-center justify-content-center ${brakeData.padWear > 80 ? "bg-danger" : "bg-success"}`}
                          style={{ width: "40px", height: "40px" }}
                        >
                          <span className="text-white fw-bold">%</span>
                        </div>
                      </div>
                      <div>
                        <h6 className="mb-1">Brake Pad Wear</h6>
                        <h4 className={`mb-0 ${brakeData.padWear > 80 ? "text-danger" : "text-success"}`}>
                          {brakeData.padWear}%
                        </h4>
                        <small className="text-muted">สึกหรอผ้าเบรก</small>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-3">
                  <div className="progress" style={{ height: "10px" }}>
                    <div
                      className={`progress-bar ${brakeData.padWear > 80 ? "bg-danger" : "bg-success"}`}
                      style={{ width: `${brakeData.padWear}%` }}
                    ></div>
                  </div>
                  <small className="text-muted">Brake Pad Condition</small>
                </div>

                {brakeData.isWearCritical && (
                  <div className="alert alert-danger mt-3" role="alert">
                    <AlertTriangle className="me-2" size={20} />
                    <strong>Critical Wear!</strong> ผ้าเบรกใกล้หมดอายุการใช้งาน กรุณาเปลี่ยนทันที
                  </div>
                )}

                <div className="mt-3">
                  <small className="text-muted">📌 เชื่อมโยงกับ: ระบบความปลอดภัยยานยนต์, เครื่องกล, IoT Safety System</small>
                </div>
              </div>
            </div>
          </div>

          {/* Fuel & Efficiency Zone */}
          <div className="col-lg-6">
            <div className="card h-100 border-0 shadow-sm">
              <div className="card-header bg-success text-white">
                <h5 className="card-title mb-0">
                  <Fuel className="me-2" size={20} />
                  Fuel & Efficiency Zone – ระบบเชื้อเพลิงและการประหยัดพลังงาน
                </h5>
              </div>
              <div className="card-body">
                <div className="row g-3">
                  <div className="col-md-4">
                    <div className="text-center p-3 bg-light rounded">
                      <Fuel className="text-success mb-2" size={32} />
                      <h6 className="mb-1">Fuel Level</h6>
                      <h4 className="mb-0 text-success">{fuelData.level}%</h4>
                      <small className="text-muted">ระดับน้ำมัน</small>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="text-center p-3 bg-light rounded">
                      <TrendingUp className="text-info mb-2" size={32} />
                      <h6 className="mb-1">Consumption</h6>
                      <h4 className="mb-0 text-info">{fuelData.consumption}</h4>
                      <small className="text-muted">km/L</small>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="text-center p-3 bg-light rounded">
                      <div
                        className={`rounded-circle mx-auto mb-2 d-flex align-items-center justify-content-center ${fuelData.ecoMode ? "bg-success" : "bg-secondary"}`}
                        style={{ width: "40px", height: "40px" }}
                      >
                        <span className="text-white fw-bold">E</span>
                      </div>
                      <h6 className="mb-1">ECO Mode</h6>
                      <span className={`badge ${fuelData.ecoMode ? "bg-success" : "bg-secondary"}`}>
                        {fuelData.ecoMode ? "Active" : "Inactive"}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-3">
                  <h6>Fuel Level Indicator</h6>
                  <div className="progress" style={{ height: "15px" }}>
                    <div
                      className={`progress-bar ${fuelData.level < 20 ? "bg-danger" : fuelData.level < 50 ? "bg-warning" : "bg-success"}`}
                      style={{ width: `${fuelData.level}%` }}
                    ></div>
                  </div>
                </div>

                <div className="mt-3">
                  <small className="text-muted">📌 เชื่อมโยงกับ: วิศวกรรมยานยนต์, การผลิตยานยนต์, IT Data Logging</small>
                </div>
              </div>
            </div>
          </div>

          {/* Manufacturing & IT Zone */}
          <div className="col-lg-6">
            <div className="card h-100 border-0 shadow-sm">
              <div className="card-header bg-info text-white">
                <h5 className="card-title mb-0">
                  <Wrench className="me-2" size={20} />
                  Manufacturing & IT Zone – ระบบ IT และการผลิต
                </h5>
              </div>
              <div className="card-body">
                <div className="row g-3 mb-3">
                  <div className="col-md-6">
                    <div className="d-flex align-items-center p-3 bg-light rounded">
                      <div
                        className={`me-3 rounded-circle d-flex align-items-center justify-content-center ${manufacturingData.sensorStatus === "Error" ? "bg-danger" : "bg-success"}`}
                        style={{ width: "40px", height: "40px" }}
                      >
                        <span className="text-white fw-bold">S</span>
                      </div>
                      <div>
                        <h6 className="mb-1">Sensor Status</h6>
                        <span
                          className={`badge ${manufacturingData.sensorStatus === "Error" ? "bg-danger" : "bg-success"}`}
                        >
                          {manufacturingData.sensorStatus}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="d-flex align-items-center p-3 bg-light rounded">
                      <AlertTriangle className="text-warning me-3" size={32} />
                      <div>
                        <h6 className="mb-1">Bottlenecks</h6>
                        <h4 className="mb-0 text-warning">{manufacturingData.bottleneckCount}</h4>
                        <small className="text-muted">จุดคอขวด</small>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mb-3">
                  <h6>OBD-II Fault Codes</h6>
                  {manufacturingData.faultCodes.length > 0 ? (
                    <div className="d-flex flex-wrap gap-2">
                      {manufacturingData.faultCodes.map((code, index) => (
                        <span key={index} className="badge bg-danger">
                          {code}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <span className="badge bg-success">No Fault Codes</span>
                  )}
                </div>

                <div className="mb-3">
                  <h6>Error Trend Analysis</h6>
                  <div className="d-flex align-items-center">
                    <div className="progress flex-grow-1 me-3" style={{ height: "10px" }}>
                      <div
                        className={`progress-bar ${manufacturingData.errorTrend > 15 ? "bg-danger" : manufacturingData.errorTrend > 10 ? "bg-warning" : "bg-success"}`}
                        style={{ width: `${(manufacturingData.errorTrend / 20) * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-muted">{manufacturingData.errorTrend}/20</span>
                  </div>
                </div>

                <div className="mt-3">
                  <small className="text-muted">📌 เชื่อมโยงกับ: ระบบการผลิต, IoT Sensors, Data Analytics</small>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Status Summary */}
        <div className="row mt-4">
          <div className="col-12">
            <div className="card border-0 shadow-sm">
              <div className="card-header bg-dark text-white">
                <h5 className="card-title mb-0">System Status Summary</h5>
              </div>
              <div className="card-body">
                <div className="row text-center">
                  <div className="col-md-3">
                    <div
                      className={`p-3 rounded ${engineData.isOverheating ? "bg-danger text-white" : "bg-success text-white"}`}
                    >
                      <h6>Engine Status</h6>
                      <span>{engineData.isOverheating ? "Warning" : "Normal"}</span>
                    </div>
                  </div>
                  <div className="col-md-3">
                    <div
                      className={`p-3 rounded ${brakeData.isWearCritical ? "bg-danger text-white" : "bg-success text-white"}`}
                    >
                      <h6>Brake Status</h6>
                      <span>{brakeData.isWearCritical ? "Critical" : "Normal"}</span>
                    </div>
                  </div>
                  <div className="col-md-3">
                    <div
                      className={`p-3 rounded ${fuelData.level < 20 ? "bg-warning text-dark" : "bg-success text-white"}`}
                    >
                      <h6>Fuel Status</h6>
                      <span>{fuelData.level < 20 ? "Low" : "Normal"}</span>
                    </div>
                  </div>
                  <div className="col-md-3">
                    <div
                      className={`p-3 rounded ${manufacturingData.sensorStatus === "Error" ? "bg-danger text-white" : "bg-success text-white"}`}
                    >
                      <h6>Manufacturing</h6>
                      <span>{manufacturingData.sensorStatus}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
